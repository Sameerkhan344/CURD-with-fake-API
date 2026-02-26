import { Provider } from "react-redux";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import store from "../utlis/store/store";
const AppLayout = () => {
  return (
    <Provider store={store}>
      <div className="app">
        <Header />
        <Outlet />
      </div>
    </Provider>
  );
};

export default AppLayout;
