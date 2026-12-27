import { useEffect, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  writeBatch,
  type DocumentData,
  type QueryDocumentSnapshot,
} from "firebase/firestore";
import { db } from "../services/firebase";
import { SEED_VOLUNTEERS } from "../data/techItEasy";
import type { Volunteer } from "../types";

export type VolunteerStatus = "pending" | "approved" | "rejected";

export interface AdminVolunteer extends Omit<Volunteer, "status" | "demo"> {
  status: VolunteerStatus;
  email: string;
  description: string;
  consent: boolean;
}

function text(value: unknown) {
  return typeof value === "string" ? value : "";
}

function profile(data: DocumentData) {
  return {
    name: text(data.name),
    phone: text(data.phone),
    city: text(data.city),
    skills: Array.isArray(data.skills)
      ? data.skills.filter((s): s is string => typeof s === "string")
      : [],
    availability: text(data.availability) || "Flexible",
    available: data.available === true,
  };
}

export function subscribeToApplications(
  receive: (rows: AdminVolunteer[]) => void,
  fail: () => void,
) {
  return onSnapshot(
    collection(db, "volunteers"),
    { includeMetadataChanges: true },
    (snapshot) => {
      if (snapshot.metadata.fromCache || snapshot.metadata.hasPendingWrites) {
        return;
      }

      const rows = snapshot.docs.map((item): AdminVolunteer => {
        const data = item.data();

        return {
          ...profile(data),
          id: item.id,
          email: text(data.email),
          description: text(data.description),
          consent: data.consent === true,
          status: data.status === "approved" || data.status === "rejected"
            ? data.status
            : "pending",
        };
      });

      receive(rows);
    },
    fail,
  );
}

export async function setVolunteerStatus(
  volunteer: AdminVolunteer,
  status: "approved" | "rejected",
) {
  const batch = writeBatch(db);
  const application = doc(db, "volunteers", volunteer.id);
  const listing = doc(db, "publicVolunteers", volunteer.id);

  batch.update(application, { status });

  if (status === "approved") {
    if (!volunteer.consent) throw new Error("Consent required");

    batch.set(listing, {
      name: volunteer.name,
      phone: volunteer.phone,
      city: volunteer.city,
      skills: volunteer.skills,
      availability: volunteer.availability,
      available: volunteer.available,
      status: "approved",
    });
  } else {
    batch.delete(listing);
  }

  await batch.commit();
}

export async function removeVolunteer(id: string) {
  const batch = writeBatch(db);
  batch.delete(doc(db, "publicVolunteers", id));
  batch.delete(doc(db, "volunteers", id));
  await batch.commit();
}

export function useVolunteers() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>(SEED_VOLUNTEERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const approved = query(
      collection(db, "publicVolunteers"),
      where("status", "==", "approved"),
    );

    return onSnapshot(
      approved,
      (snapshot) => {
        const live = snapshot.docs.map(
          (item: QueryDocumentSnapshot): Volunteer => ({
            ...profile(item.data()),
            id: item.id,
            status: "approved",
            demo: false,
          })
        );

        setVolunteers([...live, ...SEED_VOLUNTEERS]);
        setError("");
        setLoading(false);
      },
      () => {
        setVolunteers(SEED_VOLUNTEERS);
        setError("Could not load live volunteers. Showing demo profiles.");
        setLoading(false);
      },
    );
  }, []);

  return { volunteers, loading, error };
}