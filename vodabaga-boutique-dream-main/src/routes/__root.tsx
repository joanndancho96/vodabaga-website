import { createRootRoute, Outlet } from '@tanstack/react-router';
import React from 'react';

// The Absolute Root Layout Wrapper for the Voda Baga Platform
export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      {/* 
        This is the global viewport container. 
        It safely renders our homepage layout, navbar, and components.
      */}
      <Outlet />
    </React.Fragment>
  );
}