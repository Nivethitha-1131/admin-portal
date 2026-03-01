import Text "mo:core/Text";
import Array "mo:core/Array";
import List "mo:core/List";

actor {
  public type Member = {
    id : Text;
    name : Text;
    role : Text;
    status : Text;
    avatarInitial : Text;
  };

  public type Team = {
    teamId : Text;
    teamName : Text;
    members : [Member];
  };

  public type LoginResult = {
    #ok : Text;
    #err : Text;
  };

  let members : [Member] = [
    {
      id = "sauvik_deb";
      name = "Sauvik Deb";
      role = "Chief Executive Officer";
      status = "Active";
      avatarInitial = "SD";
    },
    {
      id = "pooja_s";
      name = "Pooja S";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "PS";
    },
    {
      id = "thipshiga_s";
      name = "Thipshiga S";
      role = "Chief Operating Officer";
      status = "Active";
      avatarInitial = "TS";
    },
    {
      id = "prajwal_n";
      name = "Prajwal N";
      role = "Chief Architect";
      status = "Active";
      avatarInitial = "PN";
    },
    {
      id = "kumar";
      name = "Kumar K";
      role = "Head of Operations";
      status = "Active";
      avatarInitial = "KK";
    },
    {
      id = "soundarya_r";
      name = "Soundarya R";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "SR";
    },
    {
      id = "palko_g";
      name = "Palko G";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "PG";
    },
    {
      id = "bangaru_r";
      name = "Bangaru R";
      role = "Technical Project Manager";
      status = "Active";
      avatarInitial = "BR";
    },
    {
      id = "gopalakrishnan_a";
      name = "Gopalakrishnan A";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "GA";
    },
    {
      id = "indhumathy_vv";
      name = "Indhumathy VV";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "IV";
    },
    {
      id = "kavya_n";
      name = "Kavya N";
      role = "Senior Java Developer";
      status = "Active";
      avatarInitial = "KN";
    },
    {
      id = "manuthuba_d";
      name = "Manuthuba D";
      role = "Java Developer";
      status = "Active";
      avatarInitial = "MD";
    },
    {
      id = "sofiya_n";
      name = "Sofiya N";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "SN";
    },
    {
      id = "vimalnaayagi_k";
      name = "Vimalnaayagi K";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "VK";
    },
    {
      id = "soundhra_g";
      name = "Soundhra G";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "SG";
    },
    {
      id = "pooja_m";
      name = "Pooja M";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "PM";
    },
    {
      id = "vijay_d";
      name = "Vijay D";
      role = "Regional Operations Head";
      status = "Active";
      avatarInitial = "VD";
    },
    {
      id = "harshitha_k";
      name = "Harshitha K";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "HK";
    },
    {
      id = "manish_s";
      name = "Manish S";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "MS";
    },
    {
      id = "varun_b";
      name = "Varun B";
      role = "Accounting Specialist";
      status = "Active";
      avatarInitial = "VB";
    },
    {
      id = "mohan_c";
      name = "Mohan C";
      role = "President";
      status = "Active";
      avatarInitial = "MC";
    },
    {
      id = "karthik_l";
      name = "Karthik L";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "KL";
    },
    {
      id = "francis_x";
      name = "Francis X";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "FX";
    },
    {
      id = "nandhini_s";
      name = "Nandhini S";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "NS";
    },
    {
      id = "sandeep_g";
      name = "Sandeep G";
      role = "Senior Java Developer";
      status = "Active";
      avatarInitial = "SG";
    },
    {
      id = "madhan_raj";
      name = "Madhan Raj";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "MR";
    },
    {
      id = "arunkumar_r";
      name = "Arunkumar R";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "AR";
    },
    {
      id = "begum_s";
      name = "Begum S";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "BS";
    },
    {
      id = "charan_raj";
      name = "Charan Raj";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "CR";
    },
    {
      id = "sarath_chandra";
      name = "Sarath Chandra";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "SC";
    },
    {
      id = "ratna";
      name = "Ratna";
      role = "Java Developer";
      status = "Active";
      avatarInitial = "R";
    },
    {
      id = "ishwarya_sj";
      name = "Ishwarya SJ";
      role = "Testing Specialist";
      status = "Active";
      avatarInitial = "IS";
    },
    {
      id = "karthikeyan_t";
      name = "Karthikeyan T";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "KT";
    },
    {
      id = "deepa_j";
      name = "Deepa J";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "DJ";
    },
    {
      id = "kiran";
      name = "Kiran";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "K";
    },
    {
      id = "sruthi";
      name = "Sruthi";
      role = "Testing Specialist";
      status = "Active";
      avatarInitial = "S";
    },
    {
      id = "mary_raj";
      name = "Mary Raj";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "MR";
    },
    {
      id = "venkatesan_s";
      name = "Venkatesan S";
      role = "Backend Developer";
      status = "Active";
      avatarInitial = "VS";
    },
    {
      id = "mohammed_s";
      name = "Mohammed S";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "MS";
    },
    {
      id = "reema";
      name = "Reema";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "R";
    },
    {
      id = "vimalatha_v";
      name = "Vimalatha V";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "VV";
    },
    {
      id = "karthik_s";
      name = "Karthik S";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "KS";
    },
    {
      id = "preeti_r";
      name = "Preeti R";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "PR";
    },
    {
      id = "anitha_s";
      name = "Anitha S";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "AS";
    },
    {
      id = "tabbasum_b";
      name = "Tabbasum B";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "TB";
    },
    {
      id = "nazima_b";
      name = "Nazima B";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "NB";
    },
    {
      id = "tridha";
      name = "Tridha";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "T";
    },
    {
      id = "jayaprasannakumari";
      name = "Jayaprasanna Kumari";
      role = "Business Development Executive";
      status = "Active";
      avatarInitial = "JK";
    },
    {
      id = "satish_k";
      name = "Satish K";
      role = "Backend Developer";
      status = "Active";
      avatarInitial = "SK";
    },
  ];

  public query ({ caller }) func getMembers() : async [Member] {
    members;
  };

  public query ({ caller }) func getTeams() : async [Team] {
    let teams = List.empty<Team>();
    let teamSize = 4;

    var teamId = 1;
    var index = 0;

    while (index < members.size()) {
      var currentTeamSize = 0;
      let teamMembers = List.empty<Member>();

      while (currentTeamSize < teamSize and index < members.size()) {
        teamMembers.add(members[index]);
        index += 1;
        currentTeamSize += 1;
      };

      let team : Team = {
        teamId = teamId.toText();
        teamName = "Team " # teamId.toText();
        members = teamMembers.toArray();
      };

      teams.add(team);
      teamId += 1;
    };

    teams.toArray();
  };

  public query ({ caller }) func login(username : Text, password : Text) : async LoginResult {
    let validCredentials = [
      {
        username = "SAUVIK_DEB";
        password = "sauvik@ceo";
      },
      {
        username = "POOJA_S";
        password = "pooja@bde";
      },
      {
        username = "THIPSHIGA_S";
        password = "thipshi@coo";
      },
      {
        username = "PRAJWAL_N";
        password = "prajwal@ca";
      },
    ];

    switch (validCredentials.find(func(c) { c.username == username and c.password == password })) {
      case (?_cred) { #ok(username) };
      case (null) { #err("Incorrect username or password.") };
    };
  };
};
