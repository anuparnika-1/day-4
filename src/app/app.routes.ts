import { Routes } from '@angular/router';
import { About } from './ui/about/about';
import { Service } from './ui/service/service';
import { concat } from 'rxjs';
import { Contact } from './ui/contact/contact';
import { Product } from './ui/product/product';
import { Home } from './ui/home/home';
import { singleveiw } from './ui/singleveiw/singleveiw';


export const routes: Routes = [
      {path:'home',component:Home},
    {path:'about',component:About},
    {path:'service',component:Service},
    {path:'contact',component:Contact},
    {path:'product',component:Product},
    {path:'singleview/:titileid',component:singleveiw}
];
