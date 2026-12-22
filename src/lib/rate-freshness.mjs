export function formatRateUpdatedAtIst(updatedAt) {
 const date = new Date(updatedAt);
 if (!updatedAt || !Number.isFinite(date.getTime())) return "";
 return `${date.toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"medium",timeZone:"Asia/Kolkata"})} IST`;
}

export function publishedRateStatus(updatedAt, now = Date.now()) {
 const date = new Date(updatedAt);
 if (!updatedAt || !Number.isFinite(date.getTime()) || date.getTime() > now + 60000) return {fresh:false,label:""};
 const fresh = now - date.getTime() <= 24 * 60 * 60 * 1000;
 return {fresh,label:""};
}
