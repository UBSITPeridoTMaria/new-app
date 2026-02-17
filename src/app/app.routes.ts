import { Routes } from '@angular/router';
import { UserProfileComponent } from './AcctSettings/user-profile/user-profile.component';
import { HomeComponent } from './parts/home/home.component';
import { PaymentInfoComponent } from './AcctSettings/payment-info/payment-info.component';
import { UserBioComponent } from './AcctSettings/user-bio/user-bio.component';

export const routes: Routes = [{
    path: 'home',
    component: HomeComponent,
},
{
    path: 'profile',
    component: UserProfileComponent,
},
{
    path: 'payment',
    component: PaymentInfoComponent,
},
{
    path: 'bio',
    component: UserBioComponent,
}
];
