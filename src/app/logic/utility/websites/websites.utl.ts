import _ from "lodash";
import { createWebsiteFormModel, UpdateWebsiteFormModel } from "../../models/websites/websites-api.models";

export const stringifyWebstiesSocialLinks = (raw: createWebsiteFormModel | UpdateWebsiteFormModel) => (_.omit({
    ...raw,
    SocialLinksJson: JSON.stringify(
    raw.SocialLinks.map(x => ({ id: x.id, account_social_url: x.account_social_url }))
    )
}, 'SocialLinks'))