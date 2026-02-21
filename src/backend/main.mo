import Time "mo:core/Time";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

actor {
  type SkillCategory = {
    #aiDataScience;
    #softwareDevelopment;
    #cybersecurity;
    #gameDevelopment;
    #robotics;
  };

  type Lesson = {
    moduleTitle : Text;
    moduleDescription : Text;
    estimatedDuration : Nat;
    exercises : [Text];
  };

  type Skill = {
    title : Text;
    description : Text;
    category : SkillCategory;
    difficultyLevel : { #beginner; #intermediate; #advanced };
    estimatedDuration : Nat;
    xpReward : Nat;
    contentStructure : {
      microLessons : [Lesson];
      practiceExercises : [Text];
      miniProject : Text;
      skillQuizId : Nat;
    };
  };

  type UserLessonProgress = {
    lessonId : Nat;
    completed : Bool;
    completionTimestamp : Time.Time;
  };

  type Certificate = {
    id : Nat;
    skillName : Text;
    owner : Principal;
    issuedAt : Time.Time;
  };

  module Certificate {
    public func compare(cert1 : Certificate, cert2 : Certificate) : Order.Order {
      Int.compare(cert1.id, cert2.id);
    };
  };

  type SkillProgress = {
    skillId : Nat;
    completedLessons : [UserLessonProgress];
    quizScore : Nat;
    challengeCompleted : Bool;
    completionTimestamp : ?Time.Time;
  };

  type UserProfile = {
    principal : Principal;
    username : Text;
    email : Text;
    xp : Nat;
    level : Nat;
    dailyStreak : Nat;
    lastActivityTimestamp : Time.Time;
    careerGoal : Text;
    skillsProgress : [SkillProgress];
    totalTimeSpent : Nat;
    certificates : [Certificate];
    isNewUser : Bool;
  };

  var nextCertificateId = 0;
  var nextSkillId = 0;
  var nextQuizId = 0;

  let userProfiles = Map.empty<Principal, UserProfile>();
  let skills = Map.empty<Nat, Skill>();

  type CreateSkillInput = {
    title : Text;
    description : Text;
    category : SkillCategory;
    difficultyLevel : { #beginner; #intermediate; #advanced };
    estimatedDuration : Nat;
    xpReward : Nat;
    contentStructure : {
      microLessons : [Lesson];
      practiceExercises : [Text];
      miniProject : Text;
      skillQuizId : Nat;
    };
  };

  public shared ({ caller }) func createSkill(input : CreateSkillInput) : async () {
    let skill : Skill = {
      title = input.title;
      description = input.description;
      category = input.category;
      difficultyLevel = input.difficultyLevel;
      estimatedDuration = input.estimatedDuration;
      xpReward = input.xpReward;
      contentStructure = input.contentStructure;
    };
    let skillId = nextSkillId;
    skills.add(skillId, skill);
    nextSkillId += 1;
  };

  public shared ({ caller }) func registerUser(username : Text, email : Text) : async () {
    if (username.size() < 2 or username.size() > 20) {
      Runtime.trap("Username must be between 2 and 20 characters");
    };
    if (userProfiles.containsKey(caller)) {
      Runtime.trap("User already registered");
    };
    let newProfile : UserProfile = {
      principal = caller;
      username;
      email;
      xp = 0;
      level = 1;
      dailyStreak = 0;
      lastActivityTimestamp = 0;
      skillsProgress = [];
      totalTimeSpent = 0;
      certificates = [];
      careerGoal = "";
      isNewUser = true;
    };
    userProfiles.add(caller, newProfile);
  };

  public shared ({ caller }) func issueCertificate(skillName : Text) : async () {
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) {
        let certificate : Certificate = {
          id = nextCertificateId;
          skillName;
          owner = caller;
          issuedAt = Time.now();
        };
        let updatedCertificates = profile.certificates.concat([certificate]);
        nextCertificateId += 1;

        let updatedProfile = {
          profile with
          certificates = updatedCertificates;
        };

        userProfiles.add(caller, updatedProfile);
      };
    };
  };

  public query ({ caller }) func getCertificates() : async [Certificate] {
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) {
        let filteredCertificates = profile.certificates.filter(
          func(cert) {
            cert.owner == caller;
          }
        );
        filteredCertificates.sort();
      };
    };
  };

  public shared ({ caller }) func updateSkillProgress(skillId : Nat) : async () {
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) {
        let updatedSkillsProgress = profile.skillsProgress.concat([
          {
            skillId;
            completedLessons = [];
            quizScore = 0;
            challengeCompleted = false;
            completionTimestamp = null;
          },
        ]);
        let updatedProfile = {
          profile with
          skillsProgress = updatedSkillsProgress;
        };
        userProfiles.add(caller, updatedProfile);
      };
    };
  };

  public query ({ caller }) func getAllSkills() : async [Skill] {
    skills.values().toArray();
  };

  public query ({ caller }) func getSkillById(skillId : Nat) : async Skill {
    switch (skills.get(skillId)) {
      case (null) { Runtime.trap("Skill does not exist") };
      case (?skill) { skill };
    };
  };
};
