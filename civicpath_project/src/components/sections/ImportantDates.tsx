import { IMPORTANT_DATES } from '../../constants';
import { Calendar as CalendarIcon, Clock, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export default function ImportantDates() {
  const handleSyncCalendar = () => {
    // Basic ICS generation for demonstration
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//CivicPath//Election Education Platform//EN
BEGIN:VEVENT
UID:election-day-2026@civicpath.org
DTSTAMP:20260501T000000Z
DTSTART:20261103T070000
DTEND:20261103T200000
SUMMARY:Election Day 2026
DESCRIPTION:The final day to cast your vote in person or drop off your mail-in ballot.
END:VEVENT
BEGIN:VEVENT
UID:reg-deadline-2026@civicpath.org
DTSTAMP:20260501T000000Z
DTSTART:20261015T170000
DTEND:20261015T180000
SUMMARY:Voter Registration Deadline
DESCRIPTION:Last day to register to vote.
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'election_dates.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="dates" className="py-24 bg-blue-600 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-500 rounded-full opacity-50 blur-3xl mix-blend-multiply pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-indigo-500 rounded-full opacity-50 blur-3xl mix-blend-multiply pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Notification Banner */}
          <div className="w-full lg:w-1/3">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-2xl border-4 border-yellow-400"
            >
              <div className="flex items-center gap-3 text-yellow-600 mb-4">
                <AlertTriangle className="w-8 h-8" />
                <h3 className="text-xl font-black uppercase tracking-tight">Urgent Deadline</h3>
              </div>
              <h4 className="text-3xl font-bold text-gray-900 mb-4">Last Day to Register</h4>
              <p className="text-xl text-red-600 font-bold mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5" /> October 15th, 5:00 PM
              </p>
              
              <div className="space-y-4 mb-8">
                <p className="text-gray-600 font-medium">Three ways to register before time runs out:</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">1</span>
                    <span className="font-semibold text-gray-800">Online via State Portal</span>
                  </li>
                  <li className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">2</span>
                    <span className="font-semibold text-gray-800">By Mail (Must be postmarked)</span>
                  </li>
                  <li className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">3</span>
                    <span className="font-semibold text-gray-800">In-Person at DMV/County Office</span>
                  </li>
                </ul>
              </div>

              <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 rounded-xl transition-colors text-lg shadow-sm">
                Register Now
              </button>
            </motion.div>
          </div>

          {/* Timeline & Calendar */}
          <div className="w-full lg:w-2/3">
            <div className="text-white mb-10">
              <h2 className="text-sm font-bold text-blue-200 uppercase tracking-widest mb-2">The Countdown</h2>
              <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Important Dates</h3>
              <p className="text-blue-100 text-lg max-w-xl">
                Don't let these dates slip by. Add them to your calendar to stay on track.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {IMPORTANT_DATES.map((item, idx) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full ${item.type === 'deadline' ? 'bg-red-500/20 text-red-200' : 'bg-green-500/20 text-green-200'}`}>
                      {item.type}
                    </span>
                    <div className="text-right">
                      <p className="text-white font-bold">{item.date}</p>
                      <p className="text-blue-200 text-sm">{item.time}</p>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-blue-100 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center md:justify-start">
              <button 
                onClick={handleSyncCalendar}
                className="bg-white text-blue-600 hover:bg-blue-50 font-bold py-4 px-8 rounded-xl transition-colors shadow-lg flex items-center gap-3 text-lg"
              >
                <CalendarIcon className="w-6 h-6" />
                Sync to My Calendar
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
