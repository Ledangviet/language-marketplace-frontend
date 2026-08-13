import { getRequestConfig } from "next-intl/server";
import { defaultLocale } from "./i18n";

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = (await requestLocale) ?? defaultLocale;

  const modules = ["auth", "admin", "public", "student", "teacher"];

  const messages = Object.fromEntries(
    await Promise.all(
      modules.map(async (name) => {
        const mod = await import(`../messages/${locale}/${name}.json`);
        return [name, mod.default];
      }),
    ),
  );

  return {
    locale,
    messages,
    timeZone: "Asia/Ho_Chi_Minh",
  };
});
