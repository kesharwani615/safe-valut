

export const formatDateTime = (date:any) => {
    if (!date) return "";
  
    const newDate = new Date(date);
  
    const formattedDate = newDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  
    const formattedTime = newDate.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  
    return `${formattedDate}, ${formattedTime}`;
  };