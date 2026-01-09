import { createFileRoute } from '@tanstack/react-router';
import Typography from '@/components/ui/typography';
import LoginForm from './-component/login-form';

export const Route = createFileRoute('/(public)/')({
    head: () => ({
        meta: [
            { name: 'description', content: 'Login to your account' },
            { name: 'keywords', content: 'login, authentication, user' },
            {
                title: 'Login - Integrated Merchant System',
            },
        ],
    }),
    component: LoginComponent,
});

export function LoginComponent() {
    return (
        <div className="flex w-full max-w-lg flex-col gap-10">
            <div>
                <Typography weight="bold" variant="default" size="h3">
                    Welcome to eTranzact
                </Typography>
                <Typography weight="bold" variant="default" size="h3">
                    Integrated Merchant System
                </Typography>
            </div>
            <LoginForm />
        </div>
    );
}
