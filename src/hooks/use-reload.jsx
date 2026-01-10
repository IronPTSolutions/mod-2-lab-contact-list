import { useCallback, useState } from "react";

function useReload() {
  const [reload, setReload] = useState(false);
  
  const toggleReload = useCallback(() => 
    setReload((reload) => !reload)
  , []);

  return { reload, toggleReload };
}

export default useReload;