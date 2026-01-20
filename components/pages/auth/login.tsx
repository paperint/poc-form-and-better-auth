'use client';

import PasswordField from '@/components/form/password-field';
import TextField from '@/components/form/text-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup } from '@/components/ui/field';
import { signInUsernameAction } from '@/lib/actions';
// import { authClient } from "@/lib/auth-client";
import { zodResolver } from '@hookform/resolvers/zod';
import { User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';

const formSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters.')
    .max(32, 'Username must be at most 32 characters.'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters.')
    .max(100, 'Password must be at most 100 characters.'),
});

const LoginSection = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      const res = await signInUsernameAction(data);
      console.log('🚀 ~ onSubmit ~ res:', res);

      toast.success('เข้าสู่ระบบสำเร็จ');
      //   router.push('/dashboard');
      //   router.refresh();
    } catch (error) {
      console.error('🚀 ~ onSubmit ~ error:', error);
      toast.error('An error occurred during login');
    }
  }

  return (
    <section className="flex h-full min-h-dvh w-full items-center justify-center">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-login" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup className="flex flex-col gap-4">
              <TextField
                form={form}
                name="username"
                label="Username"
                htmlFor="form-rhf-login-username"
                placeholder="Enter your username"
                icon={<User className="h-4 w-4" />}
              />

              <PasswordField
                form={form}
                name="password"
                label="Password"
                htmlFor="form-rhf-login-password"
                placeholder="Enter your password"
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button type="submit" className="w-full" form="form-rhf-login">
              Login
            </Button>
          </Field>
        </CardFooter>
      </Card>
    </section>
  );
};

export default LoginSection;
