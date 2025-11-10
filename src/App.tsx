import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/react-router/v7";
import { Toaster } from "sonner";
import PageComponents from "./pages/page-components";
import PageHome from "./pages/page-home";
import LayoutMain from "./pages/layout-main";
import PageRefundRequestDetails from "./pages/page-refund-request-details";
import PageNewRefundRequest from "./pages/page-new-refund-request";
import PageFinishedRequest from "./pages/page-finished-request";
import { routes } from "./helpers/utils";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <Toaster position="bottom-right" />
        <BrowserRouter>
          <Routes>
            <Route element={<LayoutMain />}>
              <Route index element={<PageHome />} />
              <Route path={routes.components} element={<PageComponents />} />
              <Route
                path={routes.refundRequestDetails}
                element={<PageRefundRequestDetails />}
              />
              <Route
                path={routes.newRefundRequest}
                element={<PageNewRefundRequest />}
              />
              <Route
                path={routes.finishedRequest}
                element={<PageFinishedRequest />}
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </NuqsAdapter>
    </QueryClientProvider>
  );
}

export default App;
