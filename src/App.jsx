import { Fragment, useEffect, useState } from "react";
import "./Style.scss";
import { Frame } from "@shopify/polaris";
import {
  Link as RouterLink,
  Navigate,
  Route,
  Routes,
  Outlet,
} from "react-router-dom";
import { appRoutes } from "./Utils/appRoutes";
import routes, { RouteLoading } from "./Utils/Routes";
import { NavMenu } from "@shopify/app-bridge-react";
import { apiService, baseUrl } from "./Utils/Constent";
import { useDispatch } from "react-redux";
import { ShopDetailsAction } from "./Redux/Action/ShopDetailsAction";
import { useSelector } from "react-redux";

const navigationLinks = [
  { label: "Dashboard", destination: appRoutes?.dashboard },
];

function App() {
  const urlParams = new URLSearchParams(window.location.search);
  const shop = urlParams.get("shop");
  const shopDetails = useSelector(state => state.shopDetails);
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const getShopDetail = async () => {
    const response = await apiService?.getShopDetail(shop);
    if (response?.success === true) {
      setIsLoading(false)
      dispatch(ShopDetailsAction({
        shopId: response?.message?.shopId,
        shopDomain: response?.message?.shopDomain,
      }));
    } else {
      setIsLoading(false)
    }

  }
  useEffect(() => {
    getShopDetail();
  }, []);
  return (
    <Fragment>
      <NavMenu>
        <a href="/" rel="home">
          Home
        </a>
        {(navigationLinks || []).map((x, i) => (
          <RouterLink
            key={x.label}
            to={x.destination}
          >
            {x.label}
          </RouterLink>
        ))}
      </NavMenu>

      <Frame>
        <Routes>
          <Route path="/" element={isLoading ? <RouteLoading /> : <Outlet />}>
            {(routes || []).map((x, i) => {
              return (
                <Route
                  exact={true}
                  key={i}
                  path={x.path}
                  element={x.component}
                />
              );
            })}
          </Route>
          <Route
            path={`${baseUrl}`}
            element={
              <Navigate
                to={`${appRoutes?.dashboard}${window.location.search}`}
                replace
              />
            }
          />
        </Routes>
      </Frame>
    </Fragment>
  );
}

export default App;
