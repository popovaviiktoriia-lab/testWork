import { createContext, useContext, useEffect, useState } from "react";
import { abilityRulesFor } from "../ability/casl.js";
import { useUser } from "./UserContext.js";
import { createMongoAbility } from "@casl/ability";

const AbilityContext = createContext(null);

export const AbilityProvider = ({ children }) => {

  const [ability, setAbility] = useState(() =>createMongoAbility([]))
  const {user} = useUser()

  useEffect(() => {
    if (user) {
      setAbility(abilityRulesFor(user));
    }
  }, [user]);

  return (
    <AbilityContext.Provider value={ ability }>
      {children}
    </AbilityContext.Provider>
  )
}

export const useAbility = () => useContext(AbilityContext)
