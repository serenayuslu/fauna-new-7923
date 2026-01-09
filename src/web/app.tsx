import { Route, Switch } from "wouter";
import Index from "./pages/index";
import VSaaS from "./pages/vsaas";
import Hizmetler from "./pages/hizmetler";
import Paketler from "./pages/paketler";
import NasilCalisiyoruz from "./pages/nasil-calisiyoruz";
import Hakkimizda from "./pages/hakkimizda";
import Iletisim from "./pages/iletisim";
import { Provider } from "./components/provider";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/vsaas" component={VSaaS} />
        <Route path="/hizmetler" component={Hizmetler} />
        <Route path="/paketler" component={Paketler} />
        <Route path="/nasil-calisiyoruz" component={NasilCalisiyoruz} />
        <Route path="/hakkimizda" component={Hakkimizda} />
        <Route path="/iletisim" component={Iletisim} />
      </Switch>
    </Provider>
  );
}

export default App;
