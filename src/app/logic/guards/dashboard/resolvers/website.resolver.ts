import { inject } from "@angular/core";
import { WebsiteDetailData } from "../../../models/websites/websites-api.models";
import { Website } from "../../../services/websites/website";
import { withResolverLoading } from "../../../utility/guards/resolvers.utl";


export const websiteDetailResolver = withResolverLoading<WebsiteDetailData>(
  'websiteDetailResolver',
  (route) => {
    const website = inject(Website);
    const id = route.paramMap.get('id')!;
    return website.$detail(id)
  }
);
