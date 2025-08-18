import { Routes, CanActivateFn } from '@angular/router';
import { TimelineComponent } from './pages/timeline/timeline.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { NotfoundComponent } from './pages/notfound/notfound.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { ChangepasswordComponent } from './pages/changepassword/changepassword.component';
import { UploadphotoComponent } from './pages/uploadphoto/uploadphoto.component';
import { MyPostsComponent } from './pages/my-posts/my-posts.component';
import { authBlockGuard } from './core/guards/auth-block.guard';
import { loginFirstGuard } from './core/guards/login-first.guard';

export const routes: Routes = [
  {path:'',redirectTo:'login',pathMatch:'full'},
  {path:'timeline',component:TimelineComponent,title:'timeline !'},
    {path:'navbar',component:NavbarComponent},
    {path:'my-posts',canActivate:[loginFirstGuard],component:MyPostsComponent},
    {path:'footer',component:FooterComponent},
      {path:'profile',canActivate:[loginFirstGuard],component:ProfileComponent,children:
        [{path: 'changepassword',canActivate:[loginFirstGuard], component:ChangepasswordComponent},
          {path: 'uploadphoto',canActivate:[loginFirstGuard], component:UploadphotoComponent }
        ]
      },
  {path:'login',canActivate:[authBlockGuard],component:LoginComponent,title:'login !'},
  {path:'register',canActivate:[authBlockGuard],component:RegisterComponent,title:'register !'},
  {path:'forgotPassword',component:ForgotPasswordComponent,title:'forgotPassword !'},
  {path:'**',component:NotfoundComponent,title:'NotFound!'},
];
