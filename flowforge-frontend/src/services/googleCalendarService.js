const CALENDAR_API_BASE = 'https://www.googleapis.com/calendar/v3/calendars/primary';

export const googleCalendarService = {
  
  async getEvents(accessToken, timeMin, timeMax) {
    if (!accessToken) return [];
    
    try {
      const url = new URL(`${CALENDAR_API_BASE}/events`);
      if (timeMin) url.searchParams.append('timeMin', timeMin.toISOString());
      if (timeMax) url.searchParams.append('timeMax', timeMax.toISOString());
      url.searchParams.append('singleEvents', 'true');
      url.searchParams.append('orderBy', 'startTime');

      const response = await fetch(url.toString(), {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) throw new Error('Failed to fetch Google events');
      const data = await response.json();
      
      // Map Google events to our app's format
      return (data.items || []).map(item => {
        let date = '';
        let time = '';
        
        if (item.start.dateTime) {
          const d = new Date(item.start.dateTime);
          date = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
          time = `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
        } else if (item.start.date) {
          date = item.start.date;
          time = '00:00';
        }

        return {
          id: item.id,
          googleId: item.id, // Keep original ID for updates/deletes
          title: item.summary || 'Untitled Event',
          type: 'GOOGLE', 
          date,
          time,
          color: '#4285F4', // Google Blue
          description: item.description || '',
          htmlLink: item.htmlLink
        };
      });
    } catch (error) {
      console.error('Error fetching Google events:', error);
      throw error;
    }
  },

  async createEvent(accessToken, eventData) {
    if (!accessToken) throw new Error('No access token');

    try {
      // Build start and end times
      const startDateTime = new Date(`${eventData.date}T${eventData.time}:00`).toISOString();
      const endDateTime = new Date(new Date(startDateTime).getTime() + 60 * 60 * 1000).toISOString(); // Default 1 hour

      const googleEvent = {
        summary: eventData.title,
        description: eventData.description || 'Created via FlowForge',
        start: {
          dateTime: startDateTime,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
        },
        end: {
          dateTime: endDateTime,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
        }
      };

      const response = await fetch(`${CALENDAR_API_BASE}/events`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(googleEvent)
      });

      if (!response.ok) throw new Error('Failed to create Google event');
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error creating Google event:', error);
      throw error;
    }
  },

  async deleteEvent(accessToken, eventId) {
    if (!accessToken) throw new Error('No access token');
    
    try {
      const response = await fetch(`${CALENDAR_API_BASE}/events/${eventId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      if (!response.ok) throw new Error('Failed to delete Google event');
      return true;
    } catch (error) {
      console.error('Error deleting Google event:', error);
      throw error;
    }
  }
};
