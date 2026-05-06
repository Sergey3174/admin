// //Samp lePage
import SamplePage from "../Components/Pages/PageLayout/SimplePage";
import PricingMemberShip from "../Components/Application/Ecommerce/PricingMemberShip";
import OrdersPage from "../Components/Pages/OrdersPage";
import CreateQrFormPage from "../Components/Pages/CreateQrFormPage";

export const routes = [
  // //page
  {
    path: `${process.env.PUBLIC_URL}/pages/sample-page`,
    Component: <SamplePage />,
  },
  {
    path: `${process.env.PUBLIC_URL}/pricing`,
    Component: <PricingMemberShip />,
  },
  {
    path: `${process.env.PUBLIC_URL}/orders`,
    Component: <OrdersPage />,
  },
  {
    path: `${process.env.PUBLIC_URL}/create-qr-form`,
    Component: <CreateQrFormPage />,
  },
];
