import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

const routerFutureConfig = {
  v7_startTransition: true,
  v7_relativeSplatPath: true,
};

interface WrapperProps {
  children: React.ReactNode;
}

const AllProviders: React.FC<WrapperProps> = ({ children }) => {
  return (
    <BrowserRouter future={routerFutureConfig}>
      <AuthProvider>
        <CartProvider>{children}</CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

const AuthOnlyProvider: React.FC<WrapperProps> = ({ children }) => {
  return (
    <BrowserRouter future={routerFutureConfig}>
      <AuthProvider>{children}</AuthProvider>
    </BrowserRouter>
  );
};

const RouterOnlyProvider: React.FC<WrapperProps> = ({ children }) => {
  return <BrowserRouter future={routerFutureConfig}>{children}</BrowserRouter>;
};

const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllProviders, ...options });

const renderWithAuth = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AuthOnlyProvider, ...options });

const renderWithRouter = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: RouterOnlyProvider, ...options });

export * from '@testing-library/react';
export {
  customRender as render,
  renderWithAuth,
  renderWithRouter,
  routerFutureConfig,
  AllProviders,
  AuthOnlyProvider,
  RouterOnlyProvider,
};
