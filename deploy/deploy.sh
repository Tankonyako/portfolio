#!/usr/bin/env bash
set -euo pipefail

: "${SSH_PRIVATE_KEY:?}" "${SSH_HOST:?}" "${SSH_USER:?}" "${DEPLOY_PATH:?}" "${IMAGE:?}"

step="prepare"
workdir="$(mktemp -d)"

finish()
{
    local status=$?

    rm -rf "$workdir"

    if [ "$status" -ne 0 ]
    then
        echo "Deploy failed: $step"
    fi
}

trap finish EXIT

port="${SSH_PORT:-22}"
target="${DEPLOY_PATH%/}"

printf '%s\n' "$SSH_PRIVATE_KEY" > "$workdir/key"
chmod 600 "$workdir/key"

connect()
{
    ssh -q -i "$workdir/key" -p "$port" \
        -o BatchMode=yes \
        -o LogLevel=QUIET \
        -o ConnectTimeout=15 \
        -o UserKnownHostsFile="$workdir/known_hosts" \
        "$SSH_USER@$SSH_HOST" "$@" > /dev/null 2>&1
}

run()
{
    connect "$@" < /dev/null
}

step="connect"
ssh-keyscan -q -p "$port" "$SSH_HOST" > "$workdir/known_hosts" 2> /dev/null
run "mkdir -p '$target'"

step="configure"
connect "cat > '$target/compose.yaml'" < compose.yaml
printf 'TELEGRAM_BOT_TOKEN=%s\nTELEGRAM_USER_IDS=%s\nTURNSTILE_SECRET_KEY=%s\nPORT=%s\n' \
    "${TELEGRAM_BOT_TOKEN:-}" "${TELEGRAM_USER_IDS:-}" "${TURNSTILE_SECRET_KEY:-}" "${PORT:-3000}" \
    | connect "umask 077 && cat > '$target/.env'"

step="upload"
docker save "$IMAGE" 2> /dev/null | gzip -1 | connect "gunzip | docker load -q"

step="restart"
run "cd '$target' && docker compose up -d --no-build --remove-orphans && docker image prune -f"

echo "Deployed"
