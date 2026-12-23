import { createBrowserRouter } from "react-router";
import App from "./pages/App/App";
import Contact from "./pages/Contact";
import Assertions from "./pages/Assertions/Assertions";
import { LoadShows } from "./pages/LoadShows";
import ScreenQueries from "./pages/ScreenQueries";
import MockComponent from "./pages/MockComponent";
import Responsive from "./pages/Responsive";
import BlurValidation from "./pages/BlurValidation";
import ComboboxSelect from "./pages/ComboboxSelect";
import FileUpload from "./pages/FileUpload";
import ModalPortal from "./pages/ModalPortal";
import Tabs from "./pages/Tabs";
import Toast from "./pages/Toast";
import Contacts from "./pages/Contacts";
import { contactsLoader } from "./loaders/contactsLoader";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/contacts",
    loader: contactsLoader,
    Component: Contacts,
  },
  {
    path: "/assertions",
    Component: Assertions,
  },
  {
    path: "/contact",
    Component: Contact,
  },
  {
    path: '/shows',
    Component: LoadShows,
  },
  {
    path: '/screen-queries',
    Component: ScreenQueries,
  },
  {
    path: '/mock-component',
    Component: MockComponent,
  },
  {
    path: '/responsive',
    Component: Responsive,
  },
  {
    path: '/blur-validation',
    Component: BlurValidation,
  },
  {
    path: '/combobox-select',
    Component: ComboboxSelect,
  },
  {
    path: '/file-upload',
    Component: FileUpload,
  },
  {
    path: '/modal-portal',
    Component: ModalPortal,
  },
  {
    path: '/tabs',
    Component: Tabs,
  },
  {
    path: '/toast',
    Component: Toast,
  },
  {
    path: "*",
    element: <div>404 Not Found</div>,
  }
]);

export default router;
