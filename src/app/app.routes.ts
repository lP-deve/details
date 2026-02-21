import { Routes } from '@angular/router';
import { Blogs } from './components/blogs/blogs';
import { BlogDetails } from './components/blog-details/blog-details';

export const routes: Routes = [
    {path:'', component:Blogs},
    {path: 'blog-details', component: BlogDetails}
];
