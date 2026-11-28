'use client';

import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { CONTACT } from '@/constants';
import type { Messages } from '@/i18n';
import { format } from '@/i18n/format';
import { rich } from '@/i18n/rich';
import {
    Button,
    Card,
    Field,
    Form,
    FormRow,
    Highlight,
    Honeypot,
    Input,
    Notice,
    Select,
    Spinner,
    Stack,
    Text,
    TextArea,
    Turnstile,
    type TurnstileHandle,
} from '@/ui';
import { hasSentRecently, sendContact, type SendFailure } from './send';
import { isTopic, validateContact, type ContactFields, type FieldError } from './validate';

type Props = {
    copy: Messages['contact'];
};

type Status = 'idle' | 'sending' | 'sent' | 'blocked';

const emptyFields: ContactFields = {
    name: '',
    email: '',
    topic: 'project',
    message: '',
};

export function ContactForm({ copy }: Props)
{
    const [fields, setFields] = useState<ContactFields>(emptyFields);
    const [errors, setErrors] = useState<ReadonlySet<FieldError>>(() => new Set());
    const [failure, setFailure] = useState<SendFailure | null>(null);
    const [status, setStatus] = useState<Status>('idle');
    const [sentTo, setSentTo] = useState({ name: '', email: '' });
    const [token, setToken] = useState<string | null>(null);
    const [honeypot, setHoneypot] = useState('');
    const turnstile = useRef<TurnstileHandle>(null);

    const form = copy.form;

    useEffect(() =>
    {
        let active = true;

        hasSentRecently().then((sent) =>
        {
            if (active && sent)
            {
                setStatus((current) => (current === 'idle' ? 'blocked' : current));
            }
        });

        return () =>
        {
            active = false;
        };
    }, []);

    const update = <Key extends keyof ContactFields>(key: Key, value: ContactFields[Key]) =>
    {
        setFields((current) => ({ ...current, [key]: value }));
        setErrors((current) =>
        {
            const next = new Set(current);

            next.delete(key as FieldError);

            return next;
        });
    };

    const errorFor = (key: FieldError) => (errors.has(key) ? copy.errors[key] : null);

    const submit = async (event: SubmitEvent<HTMLFormElement>) =>
    {
        event.preventDefault();

        if (status === 'sending')
        {
            return;
        }

        const invalid = validateContact(fields);

        setErrors(new Set(invalid));
        setFailure(null);

        if (invalid.length)
        {
            return;
        }

        if (CONTACT.turnstileSiteKey && !token)
        {
            setFailure('captcha');

            return;
        }

        setStatus('sending');

        const result = await sendContact({ ...fields, token: token ?? '', website: honeypot });

        turnstile.current?.reset();

        if (!result.ok)
        {
            setFailure(result.reason === 'rateLimited' ? null : result.reason);
            setStatus(result.reason === 'rateLimited' ? 'blocked' : 'idle');

            return;
        }

        setSentTo({ name: fields.name.trim(), email: fields.email.trim() });
        setFields(emptyFields);
        setStatus('sent');
    };

    if (status === 'blocked')
    {
        return (
            <Card variant="panel">
                <Notice title={copy.alreadySent.title}>{copy.alreadySent.body}</Notice>
            </Card>
        );
    }

    if (status === 'sent')
    {
        return (
            <Card variant="panel">
                <Notice log={copy.success.log} title={format(copy.success.title, { name: sentTo.name })}>
                    {rich(
                        copy.success.body,
                        { email: (chunk) => <Highlight>{chunk}</Highlight> },
                        { email: sentTo.email },
                    )}
                </Notice>
            </Card>
        );
    }

    return (
        <Card variant="panel">
            <Form onSubmit={submit}>
                <Field label={form.name} error={errorFor('name')} required>
                    <Input
                        type="text"
                        name="name"
                        autoComplete="name"
                        maxLength={CONTACT.limits.name}
                        placeholder={form.namePlaceholder}
                        value={fields.name}
                        aria-invalid={errors.has('name')}
                        onChange={(event) => update('name', event.target.value)}
                    />
                </Field>

                <Field label={form.email} error={errorFor('email')} required>
                    <Input
                        type="email"
                        name="email"
                        autoComplete="email"
                        maxLength={CONTACT.limits.email}
                        placeholder={form.emailPlaceholder}
                        value={fields.email}
                        aria-invalid={errors.has('email')}
                        onChange={(event) => update('email', event.target.value)}
                    />
                </Field>

                <Field label={form.topic} wide>
                    <Select
                        name="topic"
                        value={fields.topic}
                        onChange={(event) =>
                        {
                            if (isTopic(event.target.value))
                            {
                                update('topic', event.target.value);
                            }
                        }}
                    >
                        {CONTACT.topics.map((topic) => (
                            <option key={topic} value={topic}>
                                {form.topics[topic]}
                            </option>
                        ))}
                    </Select>
                </Field>

                <Field label={form.message} error={errorFor('message')} wide required>
                    <TextArea
                        name="message"
                        rows={6}
                        maxLength={CONTACT.limits.message}
                        placeholder={form.messagePlaceholder}
                        value={fields.message}
                        aria-invalid={errors.has('message')}
                        onChange={(event) => update('message', event.target.value)}
                    />
                </Field>

                <Honeypot name="website" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />

                {CONTACT.turnstileSiteKey && (
                    <Stack span="full">
                        <Turnstile
                            ref={turnstile}
                            siteKey={CONTACT.turnstileSiteKey}
                            label={form.captchaLabel}
                            onToken={setToken}
                        />
                    </Stack>
                )}

                {failure && (
                    <Stack span="full">
                        <Text variant="error" role="alert">{copy.errors[failure]}</Text>
                    </Stack>
                )}

                <FormRow>
                    <Text as="span" variant="dim">{format(form.footnote, { count: fields.message.length })}</Text>

                    <Button type="submit" variant="primary" disabled={status === 'sending'}>
                        {status === 'sending'
                            ? (
                                <>
                                    <Spinner />
                                    {form.sending}
                                </>
                            )
                            : form.submit}
                    </Button>
                </FormRow>
            </Form>
        </Card>
    );
}
