import { inject } from "@angular/core";
import { UserProfile } from "../../../services/user-profile/user-profile";
import { ProfileData } from "../../../models/user-profile/api/user-profile-api.models";
import { withResolverLoading } from "../../../utility/guards/resolvers.utl";



export const usersResolver = withResolverLoading<ProfileData>('usersResolver', () => {
  const user = inject(UserProfile);
  return user.$get;
});


