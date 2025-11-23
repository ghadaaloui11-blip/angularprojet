import { Routes } from '@angular/router';
import { Contact } from './pages/contact/contact';
import { Detail } from './pages/detail/detail';
import { Gallery } from './pages/gallery/gallery';
import { Home } from './pages/home/home';
import { Map } from './pages/map/map';
import { Monuments } from './pages/monuments/monuments';
import { Reserver } from './pages/reserver/reserver';
import { Error404 } from './pages/error404/error404';
import { Login } from './pages/login/login';
import { adminGuardGuard } from './services/admin-guard-guard';
import { Filters } from './pages/filters/filters';








export const routes: Routes = [
    { path: 'home', title:'home', component: Home },
    { path: 'contact', title:'contact', component: Contact },

    { path:'filter',title:'filter', component:Filters},
    { path: 'login',title:'reallogin', component:Login  },
    { path: 'monuments', title:'monuments', component: Monuments, canActivate: [adminGuardGuard] },
    { path: 'contact', title: 'contact', component: Contact },
    { path: 'map', title: 'Carte interactive', component: Map },
    { path: 'gallery', title: 'Galerie photo', component: Gallery },
    { path: 'reserver', title: 'reservation', component: Reserver },
    { path: 'details/:id', title: 'Détails Monument', component: Detail },
    { path: 'details', title: 'Détails Monument', component: Detail },

    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'admin/login', component: Login },
    { path: '**', title:'error',component:Error404 },

];
