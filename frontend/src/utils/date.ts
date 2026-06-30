import dayjs from "dayjs";
import "dayjs/locale/id";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.locale("id");
dayjs.extend(relativeTime);

export const toLocalISOString = (date: Date | string | null | undefined) => {
    if (!date) return null;

    const d = new Date(date);
    if (isNaN(d.getTime())) return null;

    const offset = d.getTimezoneOffset() * 60000;
    const localTime = new Date(d.getTime() - offset);
    return localTime.toISOString().slice(0, -1);
};

export const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    return dayjs(dateString).locale("id").format("D MMM, HH:mm");
};

export const formatDateLong = (dateString?: string) => {
    if (!dateString) return "";
    return dayjs(dateString).format("dddd, D MMMM YYYY");
};