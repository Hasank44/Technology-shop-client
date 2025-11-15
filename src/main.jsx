import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './components/pages/Home/Home';
import Register from './components/auth/Register';
import Login from './components/auth/Login';
import SearchProvider from './context/SearchProvider';
import Verify from './components/pages/Verify/Verify';
import VerifyEmail from './components/pages/Verify/VerifyEmail';
import { Provider } from 'react-redux';
import store from './redux/store';
import { PersistGate } from 'redux-persist/integration/react';
import { persistStore } from 'redux-persist';
import Profile from './components/pages/Profile/Profile';
import Orders from './components/pages/Orders/Orders';
import Setting from './components/pages/Setting/Setting';
import ReturnComponent from './components/pages/Return/Return';
import About from './components/pages/About/About';
import Support from './components/pages/Support/Support';
import Products from './components/pages/Products/Products';
import Phones from './components/pages/Phones/Phones';
import PcLaptop from './components/pages/PcLaptops/PcLaptop';
import Accessories from './components/pages/Accessories/Accessories';
import Faqs from './components/pages/Faqs/Faqs';
import { MessageProvider } from './context/MessageProvider';
import Monitor_tvs from './components/pages/Monitor-Tvs/Monitor_tvs';
import ProductProvider from './context/ProductProvider';
import SingleProduct from './components/pages/SingleProduct/SingleProduct';
import CartProvider from './context/CartProvider';
import { PrivateRoute, PublicRoute } from './components/shared/ProtectedRoute';
import ForgetPassword from './components/pages/ForgetPassword/ForgetPassword';
import SetNewPassword from './components/pages/SetNewPassword/SetNewPassword';

const persistor = persistStore(store);
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <div>Page Not Found</div>,
    children: [
    
    // global route
      { index: true, path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/support', element: <Support /> },
      { path: 'products', element: <Products /> },
      { path: '/products/phones', element: <Phones /> },
      { path: '/products/pc-laptops', element: <PcLaptop /> },
      { path: '/products/monitor-tvs', element: <Monitor_tvs /> },
      { path: '/products/accessories', element: <Accessories /> },
      { path: '/faqs', element: <Faqs /> },
      { path: '/products/product/:id', element: <SingleProduct /> },
      
      // private route
      { path: '/user/profile/:id', element: <PrivateRoute><Profile /></PrivateRoute>},
      { path: '/user/orders', element: <PrivateRoute><Orders /> </PrivateRoute>},
      { path: '/returns', element: <PrivateRoute><ReturnComponent /></PrivateRoute> },
      { path: '/user/settings/:id', element: <PrivateRoute><Setting /></PrivateRoute> },
      
      // public route
      { path: '/user/register', element: <PublicRoute><Register /></PublicRoute> },
      { path: '/user/login', element: <PublicRoute><Login /></PublicRoute> },
      { path: '/user/email/verify/:token', element: <PublicRoute><VerifyEmail /></PublicRoute> },
      { path: '/user/verify', element: <PublicRoute><Verify /></PublicRoute> },
      { path: '/forget/password', element: <PublicRoute><ForgetPassword /></PublicRoute>},
      { path: '/set-new/password/:email', element: <PublicRoute><SetNewPassword /></PublicRoute> },
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SearchProvider>
          <MessageProvider>
            <ProductProvider>
              <CartProvider>
                <RouterProvider router={router} />
              </CartProvider>
            </ProductProvider>
          </MessageProvider>
        </SearchProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
)
