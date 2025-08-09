import FileUploader from '@/components/file-uploader';
import InputError from '@/components/input-error';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import WebLayout from '@/layouts/web-layout';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

type ContactForm = {
    name: string;
    email: string;
    subject: string;
    message: string;
    files: File[];
};

export default function ContactPage() {
    const [honeypot, setHoneypot] = useState('');
    const { data, setData, post, processing, errors, reset, recentlySuccessful } = useForm<Required<ContactForm>>({
        name: '',
        email: '',
        subject: '',
        message: '',
        files: [] as File[],
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (honeypot) {
            reset();
            return;
        }

        post(route('contact.store'), {
            preserveScroll: true,
            forceFormData: true,
            onFinish: () => {
                reset();
                setInterval(() => {
                    window.location.reload();
                }, 2000);
            },
        });
    };

    // Handle image changes
    const handleImagesChange = (files: File[]) => {
        setData('files', files);
    };

    return (
        <WebLayout>
            <Head title="Contact Us" />
            <section className="mx-auto max-w-5xl py-10">
                <h2 className="font-fira mb-2 text-center text-xl font-medium text-gray-800 md:text-3xl">Have any Enquiry?</h2>
                <p className="mb-8 text-center text-base font-normal text-gray-800">Us the form below, we will be happy to hear from you.</p>
                {recentlySuccessful && (
                    <Alert className="mb-5 border-0 bg-green-200">
                        <AlertDescription className="text-gray-800">
                            Your message has been send successfully. One of our representive will contact you soon.
                        </AlertDescription>
                    </Alert>
                )}

                <form className="flex flex-col gap-6" onSubmit={submit}>
                    <input type="hidden" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Your Name"
                            />
                            <InputError message={errors.name} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email address</Label>
                            <Input
                                id="email"
                                type="email"
                                required
                                tabIndex={2}
                                autoComplete="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="email@example.com"
                            />
                            <InputError message={errors.email} />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input
                            id="subject"
                            required
                            autoFocus
                            tabIndex={3}
                            autoComplete="subject"
                            value={data.subject}
                            onChange={(e) => setData('subject', e.target.value)}
                            placeholder="Subject"
                        />
                        <InputError message={errors.subject} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea
                            id="message"
                            required
                            autoFocus
                            tabIndex={4}
                            autoComplete="message"
                            value={data.message}
                            onChange={(e) => setData('message', e.target.value)}
                            placeholder="Your message..."
                            className="h-32"
                        />
                        <InputError message={errors.message} />
                    </div>

                    <div className="grid gap-2">
                        <div className="grid w-full gap-2">
                            <Label htmlFor="files">Upload files if any...</Label>
                            <FileUploader
                                name="files"
                                onChange={handleImagesChange}
                                error={undefined}
                                initialPreview={[]}
                                multiple={true}
                                allowedTypes="all"
                                maxFileSize={5}
                            />

                            <InputError className="mt-2" message={errors.files} />
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <Button type="submit" className="px-10" disabled={processing}>
                            Send Message
                        </Button>
                    </div>
                </form>
            </section>
        </WebLayout>
    );
}
