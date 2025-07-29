import { Outlet, useNavigation, ScrollRestoration } from 'react-router-dom';



export default function Root() {
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';

  return (
    <div className="app-container">
      
      <main className="content">
        {/* {isLoading ? <LoadingIndicator /> : <Outlet />} */}
      </main>
      
      {/* <Footer /> */}
      <ScrollRestoration />
    </div>
  );
}