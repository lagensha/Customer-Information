import { Routes } from '@angular/router';
import { About } from './page/about/about';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { Pictures } from './package/pictures/pictures';

export const routes: Routes = [
      {
        path:"home",
        component:Home
    } ,
    {
        path: "about",
        component:About
    },
     {
        path:"contact",
        component:Contact
    },
    {
        path:"pictures",
        component:Pictures
    }
];
