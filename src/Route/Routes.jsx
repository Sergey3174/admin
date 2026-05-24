// //Samp lePage
import SamplePage from "../Components/Pages/PageLayout/SimplePage";
import PricingMemberShip from "../Components/Application/Ecommerce/PricingMemberShip";
import OrdersPage from "../Components/Pages/OrdersPage";
import CreateQrFormPage from "../Components/Pages/CreateQrFormPage";
import UsersProfileContain from "../Components/Application/Users/UsersProfile";
import AccountCheckPage from "../Components/Pages/AccountCheckPage";

export const routes = [
  // //page
  {
    path: `${process.env.PUBLIC_URL}/pages/sample-page`,
    Component: <SamplePage />,
  },
  {
    path: `${process.env.PUBLIC_URL}/service/pricing`,
    Component: <PricingMemberShip />,
  },
  {
    path: `${process.env.PUBLIC_URL}/service/orders`,
    Component: <OrdersPage />,
  },
  {
    path: `${process.env.PUBLIC_URL}/service/create-qr-form`,
    Component: <CreateQrFormPage />,
  },
  {
    path: `${process.env.PUBLIC_URL}/service/account-check`,
    Component: <AccountCheckPage />,
  },
  {
    path: `${process.env.PUBLIC_URL}/info/profile`,
    Component: <UsersProfileContain />,
  },
];
