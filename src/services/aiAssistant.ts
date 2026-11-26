import {
  User,
  Room,
  Hostel,
  Complaint,
  DailyMessMenu,
  PaymentTransaction,
  Announcement,
  FeeStructure,
  ChatMessage
} from '../types';

export interface AIContextInput {
  user: User;
  room?: Room;
  hostel?: Hostel;
  complaints: Complaint[];
  messMenus: DailyMessMenu[];
  payments: PaymentTransaction[];
  feeStructure: FeeStructure;
  announcements: Announcement[];
}

export const SUGGESTED_QUESTIONS = [
  'What is my room number & roommate details?',
  "What is today's mess menu?",
  'How do I submit a complaint?',
  'What are the hostel timings & curfew?',
  'How can I check my fee status?',
  'Who is my hostel warden & contact info?',
  'What announcements are currently available?',
  'How do I request a gate pass for late entry?',
];

export class AIAssistantService {
  /**
   * Generates a context-aware, friendly response using actual live hostel database
   */
  static respondToQuery(query: string, ctx: AIContextInput): ChatMessage {
    const q = query.trim().toLowerCase();
    const id = 'msg-' + Date.now();
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. Room Number and Room Details
    if (q.includes('room') && (q.includes('what') || q.includes('number') || q.includes('my') || q.includes('where') || q.includes('allot'))) {
      if (ctx.user.role !== 'student') {
        return {
          id,
          sender: 'assistant',
          timestamp,
          content: `You are currently logged in as a **${ctx.user.role.toUpperCase()}** (${ctx.user.name}). You can manage rooms and view student allocations directly in the **Room Management** tab.`,
          suggestedQuestions: ['Show total room occupancy', 'Who are the active wardens?']
        };
      }

      const roomNum = ctx.user.roomNumber || 'Not Allocated';
      const hostelName = ctx.user.hostelName || 'Aryabhatta Boys Residence';
      const room = ctx.room;

      let roommatesInfo = 'No roommates listed.';
      if (room && room.beds) {
        const others = room.beds
          .filter(b => b.isOccupied && b.studentId !== ctx.user.id && b.studentName)
          .map(b => `${b.studentName} (Bed ${b.bedNumber})`);
        if (others.length > 0) {
          roommatesInfo = `Your current roommate(s): **${others.join(', ')}**.`;
        } else {
          roommatesInfo = 'You are currently the sole occupant assigned to this room.';
        }
      }

      return {
        id,
        sender: 'assistant',
        timestamp,
        content: `📍 **Your Room Details:**\n\n- **Hostel:** ${hostelName}\n- **Room Number:** **${roomNum}** (Floor ${room?.floor || 2})\n- **Room Type:** ${room?.type ? room.type.toUpperCase() : 'Double'}\n- ${roommatesInfo}\n- **Amenities:** ${room?.amenities?.join(', ') || 'Wi-Fi 6, Study Desks, Attached Balcony'}\n\nNeed to request a room change? You can reach out to your hostel warden or submit a request in the Complaints & Requests tab.`,
        suggestedQuestions: ["Who is my hostel warden?", "What are the hostel timings?", "What is today's mess menu?"]
      };
    }

    // 2. Mess Menu Query
    if (q.includes('mess') || q.includes('food') || q.includes('menu') || q.includes('breakfast') || q.includes('lunch') || q.includes('dinner') || q.includes('snack')) {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const todayDay = days[new Date().getDay()] as DailyMessMenu['dayOfWeek'];
      const todayMenu = ctx.messMenus.find(m => m.dayOfWeek === todayDay) || ctx.messMenus[0];

      return {
        id,
        sender: 'assistant',
        timestamp,
        content: `🍽️ **Today's (${todayDay}) Mess Schedule & Menu:**\n\n` +
          `☕ **Breakfast (${todayMenu.breakfast.timing}):**\n${todayMenu.breakfast.items.map(i => `• ${i}`).join('\n')}\n\n` +
          `🍛 **Lunch (${todayMenu.lunch.timing}):**\n${todayMenu.lunch.items.map(i => `• ${i}`).join('\n')}\n\n` +
          `🥪 **Snacks (${todayMenu.snacks.timing}):**\n${todayMenu.snacks.items.map(i => `• ${i}`).join('\n')}\n\n` +
          `🍲 **Dinner (${todayMenu.dinner.timing}):**\n${todayMenu.dinner.items.map(i => `• ${i}`).join('\n')}` +
          (todayMenu.dinner.specialItem ? `\n\n✨ *Special Chef Highlight: ${todayMenu.dinner.specialItem}*` : '') +
          `\n\nYou can also submit feedback or rate tonight's meal in the **Mess Menu** section!`,
        suggestedQuestions: ['How do I submit food feedback?', 'What are the hostel timings?', 'How do I submit a complaint?']
      };
    }

    // 3. Complaint Submission
    if (q.includes('complaint') || q.includes('issue') || q.includes('repair') || q.includes('broken') || q.includes('wifi issue') || q.includes('plumbing') || q.includes('leak')) {
      const userComplaints = ctx.complaints.filter(c => c.studentId === ctx.user.id);
      const activeCount = userComplaints.filter(c => c.status !== 'resolved' && c.status !== 'rejected').length;

      return {
        id,
        sender: 'assistant',
        timestamp,
        content: `🛠️ **Submitting & Tracking Complaints:**\n\n` +
          `1. Navigate to the **Complaints** section in the left sidebar.\n` +
          `2. Click **"+ New Complaint"**.\n` +
          `3. Select the category (Electricity, Plumbing, Wi-Fi, Food, Cleaning, etc.).\n` +
          `4. Enter a descriptive title, severity priority, and optional photo.\n` +
          `5. Click **Submit** to instantly generate an electronic reference number.\n\n` +
          `📊 **Your Current Status:** You have **${activeCount} active complaint(s)** pending out of **${userComplaints.length} total** filed.\n` +
          (userComplaints.length > 0 ? `Latest: *${userComplaints[0].title}* (${userComplaints[0].status.toUpperCase()})` : ''),
        suggestedQuestions: ['What is my room number?', 'Who is my hostel warden?', 'What announcements are available?']
      };
    }

    // 4. Hostel Timings and Curfew
    if (q.includes('timing') || q.includes('curfew') || q.includes('time') || q.includes('entry') || q.includes('gate') || q.includes('late')) {
      const curfew = ctx.hostel?.curfewTime || '10:00 PM';
      return {
        id,
        sender: 'assistant',
        timestamp,
        content: `⏰ **Hostel Timings & Curfew Rules:**\n\n` +
          `- **Daily Main Gate Closes:** **${curfew}** sharp.\n` +
          `- **Morning Gate Opens:** 06:00 AM.\n` +
          `- **Mess Timings:**\n` +
          `  • Breakfast: 07:30 AM – 09:30 AM\n` +
          `  • Lunch: 12:30 PM – 02:30 PM\n` +
          `  • Snacks: 05:00 PM – 06:15 PM\n` +
          `  • Dinner: 07:30 PM – 09:45 PM\n` +
          `- **Quiet Study Hours:** 11:00 PM – 06:00 AM\n\n` +
          `🚨 **Late Entry / Overnight Pass:** If returning after ${curfew} due to lab work or medical urgency, submit a **Gate Pass** via the Attendance tab or inform your warden in advance.`,
        suggestedQuestions: ['Who is my hostel warden?', 'How do I submit a complaint?', 'What is today\'s mess menu?']
      };
    }

    // 5. Fee Status
    if (q.includes('fee') || q.includes('payment') || q.includes('dues') || q.includes('paid') || q.includes('pending amount') || q.includes('receipt')) {
      const studentPayments = ctx.payments.filter(p => p.studentId === ctx.user.id && p.status === 'success');
      const totalPaid = studentPayments.reduce((sum, p) => sum + p.amount, 0);
      const totalDues = ctx.feeStructure.totalAmount;
      const pendingAmount = Math.max(0, totalDues - totalPaid);

      return {
        id,
        sender: 'assistant',
        timestamp,
        content: `💳 **Your Hostel Fee Summary (${ctx.feeStructure.semester}):**\n\n` +
          `- **Total Applicable Fee:** ₹${totalDues.toLocaleString('en-IN')}\n` +
          `- **Total Amount Paid:** ₹${totalPaid.toLocaleString('en-IN')}\n` +
          `- **Outstanding Balance:** **₹${pendingAmount.toLocaleString('en-IN')}**\n` +
          `- **Semester Due Date:** **${ctx.feeStructure.dueDate}**\n` +
          `- **Payment Status:** ${pendingAmount === 0 ? '✅ Fully Paid' : '⏳ Pending Payment'}\n\n` +
          `You can make a simulated instant payment and download e-receipts in the **Fees** tab.`,
        suggestedQuestions: ['What is my room number?', 'What are the hostel timings?', 'What is today\'s mess menu?']
      };
    }

    // 6. Hostel Warden
    if (q.includes('warden') || q.includes('contact') || q.includes('incharge') || q.includes('proctor') || q.includes('office')) {
      const wardenName = ctx.hostel?.wardenName || 'Dr. Rajesh Verma';
      const wardenPhone = ctx.hostel?.wardenPhone || '+91 98765 43210';
      const wardenEmail = ctx.hostel?.wardenEmail || 'warden.aryabhatta@hostelai.edu';

      return {
        id,
        sender: 'assistant',
        timestamp,
        content: `👨‍🏫 **Your Hostel Warden Information:**\n\n` +
          `- **Name:** **${wardenName}**\n` +
          `- **Hostel:** ${ctx.hostel?.name || 'Aryabhatta Boys Residence'}\n` +
          `- **Phone:** ${wardenPhone}\n` +
          `- **Email:** ${wardenEmail}\n` +
          `- **Office Hours:** 04:00 PM – 06:30 PM (Ground Floor Warden Office)\n` +
          `- **Emergency Assistance:** Available 24x7 via the security desk or warden helpline.`,
        suggestedQuestions: ['What are the hostel timings?', 'How do I submit a complaint?', 'What announcements are available?']
      };
    }

    // 7. Announcements
    if (q.includes('announcement') || q.includes('notice') || q.includes('news') || q.includes('updates')) {
      const recent = ctx.announcements.slice(0, 3);
      return {
        id,
        sender: 'assistant',
        timestamp,
        content: `📢 **Latest Hostel Announcements:**\n\n` +
          recent.map(a => `• **${a.title}** (${new Date(a.publishedAt).toLocaleDateString()})\n  ${a.content.slice(0, 110)}...`).join('\n\n') +
          `\n\nCheck the **Announcements** tab in the sidebar for full text and past archive.`,
        suggestedQuestions: ["What is today's mess menu?", "How can I check my fee status?", "What are the hostel timings?"]
      };
    }

    // 8. General / Fallback
    return {
      id,
      sender: 'assistant',
      timestamp,
      content: `Hello ${ctx.user.name.split(' ')[0]}! 👋 I'm your **HostelAI Assistant**. I have live access to your hostel records, room allocation, mess schedule, fee ledger, and warden contacts.\n\nHere are some common things you can ask me:\n- *"What is my room number?"*\n- *"What is today's mess menu?"*\n- *"How do I submit a complaint?"*\n- *"What are the hostel timings?"*\n- *"How can I check my fee status?"*\n- *"Who is my hostel warden?"*`,
      suggestedQuestions: SUGGESTED_QUESTIONS.slice(0, 4)
    };
  }
}
