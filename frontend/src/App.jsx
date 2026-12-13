import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/layout/SiteLayout.jsx';
import { PageLoader } from './components/ui/PageLoader.jsx';
import { AdminRoute } from './routes/AdminRoute.jsx';
import { GuestRoute } from './routes/GuestRoute.jsx';
import { OwnerRoute } from './routes/OwnerRoute.jsx';
import { ProtectedRoute } from './routes/ProtectedRoute.jsx';
import { ScrollToTop } from './routes/ScrollToTop.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const HowToOrder = lazy(() => import('./pages/HowToOrder.jsx'));
const Shop = lazy(() => import('./pages/Shop.jsx'));
const ProductDetail = lazy(() => import('./pages/ProductDetail.jsx'));
const Cart = lazy(() => import('./pages/Cart.jsx'));
const Checkout = lazy(() => import('./pages/Checkout.jsx'));
const Orders = lazy(() => import('./pages/Orders.jsx'));
const Login = lazy(() => import('./pages/Login.jsx'));
const Register = lazy(() => import('./pages/Register.jsx'));
const Profile = lazy(() => import('./pages/Profile.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

const AdminLayout = lazy(() =>
  import('./pages/admin/AdminLayout.jsx').then((module) => ({ default: module.AdminLayout })),
);
const Dashboard = lazy(() => import('./pages/admin/Dashboard.jsx'));
const AdminProducts = lazy(() => import('./pages/admin/Products.jsx'));
const AdminOrders = lazy(() => import('./pages/admin/Orders.jsx'));
const AdminCustomers = lazy(() => import('./pages/admin/Customers.jsx'));
const AdminDelivery = lazy(() => import('./pages/admin/Delivery.jsx'));
const AdminDiscountCodes = lazy(() => import('./pages/admin/DiscountCodes.jsx'));
const AdminTeam = lazy(() => import('./pages/admin/Team.jsx'));
const AdminSettings = lazy(() => import('./pages/admin/Settings.jsx'));

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ScrollToTop />
      <Routes>
        <Route
          path="/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        <Route
          path="/register"
          element={
            <GuestRoute>
              <Register />
            </GuestRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route
            path="delivery"
            element={
              <OwnerRoute>
                <AdminDelivery />
              </OwnerRoute>
            }
          />
          <Route
            path="discount-codes"
            element={
              <OwnerRoute>
                <AdminDiscountCodes />
              </OwnerRoute>
            }
          />
          <Route
            path="team"
            element={
              <OwnerRoute>
                <AdminTeam />
              </OwnerRoute>
            }
          />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="/how-to-order" element={<HowToOrder />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:slug" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
