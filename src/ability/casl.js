import { AbilityBuilder,createMongoAbility } from "@casl/ability";

export const abilityRulesFor = (user) => {
  const { can, build } = new AbilityBuilder(createMongoAbility);

  if (user?.role === "student") {
    can("read", "PersonalInformation")
    can("read", "CheckLessons")
    can("change", "SubscribtionStatus")
  }

  if (user?.role === "teacher") {
    can("create", "NewCourse");
    can("read", "MyLessons");
    can("change", "Course");
    can("read", "Results")
  }

  return build();
};