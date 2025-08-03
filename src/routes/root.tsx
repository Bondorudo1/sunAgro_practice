import { Outlet, useNavigation, ScrollRestoration } from 'react-router-dom';
import { Suspense } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import LoadingSpinner from '../components/ui/LoadingSpinner';

import LoadingIndicator from '../components/layout/ui/LoadingIndicator';


export default function Root() {
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';

  return (
 <>

<Header />

<main className="content">
  {isLoading ? <LoadingIndicator /> : 
    <Suspense fallback={<LoadingSpinner />}>
      <Outlet />
    </Suspense>
  }
</main>

<Footer />
<ScrollRestoration />

 </>
  );
}
