import React from "react";
import "../theme/newTheme.css";

const NewThemeWrapper = ({ children }) => {
  return (
    <div className="min-h-screen bg-baseDark text-textPrimary flex flex-col items-center p-4">
      <div className="max-w-5xl w-full space-y-6">
        {children}
      </div>
    </div>
  );
};

export default NewThemeWrapper;
