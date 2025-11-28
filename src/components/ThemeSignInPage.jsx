import * as React from 'react';
import { SignInPage } from '@toolpad/core';
import { AppProvider } from '@toolpad/core/AppProvider';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const providers = [{ id: 'nodemailer', name: 'Email' }];

const signIn = async (provider) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Sign in with ${provider.id}`);
      resolve({
        success: 'Check your email for a verification link.',
      });
    }, 500);
  });
};

export default function ThemeSignInPage() {
  const theme = createTheme();

  return (
    <div className='w-11/12 absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%]'>
    <ThemeProvider theme={theme}>
      <AppProvider theme={theme}>
        <SignInPage
          signIn={signIn}
          providers={providers}
          slotProps={{
            emailField: { autoFocus: false },
            form: { noValidate: true },
          }}
        />
      </AppProvider>
    </ThemeProvider>
    </div>
  );
}
