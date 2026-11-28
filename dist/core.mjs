export const DAYS=['2027-04-14','2027-04-15'];
export const TIMES=['10:00','10:20','10:40','11:00','11:20','11:40','13:00','13:20','13:40'];
export const ROLES=['CTO','VP Engineering','Head of Product','Other'];
export const INTERESTS=['Cloud platforms','Apps','AI & data','Device integration'];
export function unavailable(day,time){return day===DAYS[0]?time==='11:20':['10:20','13:20'].includes(time)}
export function dateLabel(day){return day===DAYS[1]?'Thursday, 15 April 2027':'Wednesday, 14 April 2027'}
export function shortDate(day){return day===DAYS[1]?'Thu 15 April':'Wed 14 April'}
export function endTime(time){const [h,m]=time.split(':').map(Number);return String(h+Math.floor((m+20)/60)).padStart(2,'0')+':'+String((m+20)%60).padStart(2,'0')}
export function validate(data){const errors={};if(!data.firstName.trim())errors.firstName='Please enter your first name.';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))errors.email='Enter a valid email, e.g. name@company.com';if(!data.company.trim())errors.company='Please enter your company.';return errors}
export function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function icalEscape(s){return String(s).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;')}
export function calendarEvent(booking,now=new Date()){
 const start=new Date(`${booking.day}T${booking.time}:00+02:00`),end=new Date(start.getTime()+20*60000);
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MTechZilla//Booking Prototype//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT',`UID:${booking.id}@mtechzilla-prototype.local`,`DTSTAMP:${stamp(now)}`,`DTSTART:${stamp(start)}`,`DTEND:${stamp(end)}`,'SUMMARY:MTechZilla — Demo booth meeting','LOCATION:Booth B42\\, Amsterdam',`DESCRIPTION:${icalEscape('Prototype calendar event only — no real reservation. 20-minute conversation at Connected Products Expo 2027. Interests: '+(booking.interests.join(', ')||'Connected products'))}`,'STATUS:TENTATIVE','END:VEVENT','END:VCALENDAR',''].join('\r\n');
}
