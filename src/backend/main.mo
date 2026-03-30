import Array "mo:core/Array";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Time "mo:core/Time";

actor {
  type ContactSubmission = {
    name : Text;
    company : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type JobApplication = {
    name : Text;
    email : Text;
    phone : Text;
    position : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactSubmission {
    public func compare(a : ContactSubmission, b : ContactSubmission) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  module JobApplication {
    public func compare(a : JobApplication, b : JobApplication) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  let contactSubmissions = Map.empty<Text, ContactSubmission>();
  let jobApplications = Map.empty<Text, JobApplication>();

  public shared ({ caller }) func submitContactForm(id : Text, name : Text, company : Text, email : Text, phone : Text, message : Text) : async () {
    let submission : ContactSubmission = {
      name;
      company;
      email;
      phone;
      message;
      timestamp = Time.now();
    };
    contactSubmissions.add(id, submission);
  };

  public shared ({ caller }) func submitCareerForm(id : Text, name : Text, email : Text, phone : Text, position : Text, message : Text) : async () {
    let application : JobApplication = {
      name;
      email;
      phone;
      position;
      message;
      timestamp = Time.now();
    };
    jobApplications.add(id, application);
  };

  public query ({ caller }) func getContactSubmission(id : Text) : async ContactSubmission {
    switch (contactSubmissions.get(id)) {
      case (null) { Runtime.trap("Contact submission not found") };
      case (?submission) { submission };
    };
  };

  public query ({ caller }) func getJobApplication(id : Text) : async JobApplication {
    switch (jobApplications.get(id)) {
      case (null) { Runtime.trap("Job application not found") };
      case (?application) { application };
    };
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray().sort();
  };

  public query ({ caller }) func getAllJobApplications() : async [JobApplication] {
    jobApplications.values().toArray().sort();
  };
};
