'use client';

import { useState } from 'react';
import { loginFn } from '@/server/auth';
import { LoginInputs, LoginSchema } from '@/validators/auth-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { getRouteApi, Link, useRouter } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { SubmitHandler, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import PasswordField from '@/components/@form/password-field';
import TextField from '@/components/@form/text-field';

const routeApi = getRouteApi('/(public)/');

export default function LoginForm() {
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();
    // const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const login = useServerFn(loginFn);
    const { redirect } = routeApi.useSearch();

    const { control, handleSubmit } = useForm<LoginInputs>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            username: '',
            password: '',
        },
    });

    const handleShowPassword = () => {
        setShowPassword(!showPassword);
    };

    const onSubmit: SubmitHandler<LoginInputs> = async (data) => {
        setError('');
        setLoading(true);
        try {
            await login({ data });
            await router.invalidate();
            router.navigate({ to: redirect || '/dashboard', replace: true });
        } catch (err) {
            console.log('Login error:', err);
            toast.error((err as Error).message || 'An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            {error && (
                <div className="bg-destructive/10 text-destructive mb-5 rounded-md p-3 text-sm">
                    {error}
                </div>
            )}
            <section className="flex flex-col gap-5">
                <div>
                    <TextField
                        id="username"
                        label="Username"
                        type="text"
                        control={control}
                        name="username"
                        autoComplete="current-username"
                    />
                </div>
                <div>
                    <PasswordField
                        label="Password"
                        name="password"
                        control={control}
                        type={showPassword ? 'text' : 'password'}
                        onIconClick={() => handleShowPassword()}
                        showPassword={showPassword}
                        autoComplete="new-password"
                    />
                </div>
            </section>
            <div className="my-4 flex justify-end">
                <Link
                    to="/forgot-password"
                    className="hover:text-primary text-grey-800 text-[13px] font-medium hover:underline"
                >
                    Forgot Password?
                </Link>
            </div>
            <Button
                className="h-[12.5] w-full"
                isLoading={loading}
                disabled={loading}
                label="Sign In"
                type="submit"
            />
        </form>
    );
}
