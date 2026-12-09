import { getEnabledChannels } from "../services/preferencesService.js"

const channel = await getEnabledChannels({
    userId: "user_101"
});

console.log(channel);