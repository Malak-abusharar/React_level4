import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Root from "./pages/Root.jsx";
import Home from "./pages/home/Home.jsx";
import Create from "./pages/create/Create.jsx";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { red,teal } from '@mui/material/colors';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route index element={<Home />} />
      <Route path="create" element={<Create />} />
    </Route>
  )
);
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    // @ts-ignore
    malak:{
main: '#FF5733',

    }
  },
});
function App() {
  return(
     <ThemeProvider theme={darkTheme}>
        <CssBaseline />
     <RouterProvider router={router} />
</ThemeProvider>
  );
}

export default App;
