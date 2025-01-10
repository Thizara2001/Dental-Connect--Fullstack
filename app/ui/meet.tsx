"use client";

import { MeetInfo } from "@/app/lib/definitions";
import { FormInput, FormTextArea } from "@/app/components/form";
import { Button } from "@/app/components/Button";
import React, { useEffect, useState } from "react";
import useSockets from "@/app/hooks/sockets";
import { endMeet } from "@/app/actions/meet";
import Icon from "@/app/components/Icon";

export default function Meet({
  meet,
  role,
  meetToken,
}: {
  meet: MeetInfo;
  role: "patient" | "dentist";
  meetToken: string;
}) {
  const socket = useSockets();
  const isOngoing = meet.status === "ongoing";

  useEffect(() => {
    if (!isOngoing) return;
    socket.emit("join-room", {
      meetToken,
    });
    socket.on("end-meet", () => {
      window.location.reload();
    });
  }, [isOngoing, meetToken, socket]);

  const isDentist = role === "dentist";
  return (
    <div className={"flex flex-col gap-4 p-6"}>
      <div className={"flex flex-col gap-2"}>
        <SectionTitle>
          <Icon icon={"circle-info"} className={"w-6"} />
          Details
        </SectionTitle>
        <div className={"flex flex-wrap gap-6 p-2"}>
          <div className={"flex flex-col gap-2"}>
            <SectionSubtitle>
              <Icon icon={"hourglass-start"} className={"w-4"} />
              Start Time
            </SectionSubtitle>
            <p className="flex-1 text-sm text-gray-600">
              {new Date(meet.startTime).toLocaleString("en-US", {
                timeZone: "Asia/Colombo",
              })}
            </p>
          </div>
          {(meet.endTime || isDentist) && (
            <div className={"flex flex-col gap-2"}>
              <SectionSubtitle>
                <Icon icon={"hourglass-end"} className={"w-4"} />
                End Time
              </SectionSubtitle>
              {meet.endTime ? (
                <p className="text-sm text-gray-600">
                  {new Date(meet.endTime).toLocaleString("en-US", {
                    timeZone: "Asia/Colombo",
                  })}
                </p>
              ) : (
                <Button
                  purpose={"danger"}
                  onClick={async () => {
                    await endMeet({ meetId: meet._id });
                    socket.emit("end-meet", { meetToken });
                  }}
                >
                  End Meet
                </Button>
              )}
            </div>
          )}
          <div className={"flex flex-col gap-2"}>
            <SectionSubtitle>
              <Icon icon={"signal"} className={"w-4"} />
              Status
            </SectionSubtitle>
            <p className="text-sm text-gray-600">{meet.status}</p>
          </div>
        </div>
      </div>
      {isDentist ? (
        <NotesEditor meet={meet} meetToken={meetToken} isOngoing={isOngoing} />
      ) : (
        <NotesViewer meet={meet} isOngoing={isOngoing} />
      )}
      {isDentist ? (
        <PrescriptionEditor
          meet={meet}
          meetToken={meetToken}
          isOngoing={isOngoing}
        />
      ) : (
        <PrescriptionViewer meet={meet} isOngoing={isOngoing} />
      )}
      <Chat
        meet={meet}
        meetToken={meetToken}
        role={role}
        isOngoing={isOngoing}
      />
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
      {children}
    </h2>
  );
}

function SectionSubtitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-1 text-sm font-semibold text-foreground">
      {children}
    </h3>
  );
}

function NotesEditor({
  meet,
  meetToken,
  isOngoing,
}: {
  meet: MeetInfo;
  meetToken: string;
  isOngoing: boolean;
}) {
  const socket = useSockets();
  const [notes, setNotes] = useState<string | undefined>(meet.notes);

  useEffect(() => {
    if (!isOngoing) return;
    socket.emit("update-meet", {
      meetToken,
      data: { name: "notes", value: notes },
    });
  }, [socket, notes, meetToken, isOngoing]);

  return (
    <div className={"flex flex-col gap-2"}>
      <SectionTitle>
        <Icon icon={"note-sticky"} className={"w-6"} />
        Notes
      </SectionTitle>
      <FormTextArea
        id={"notes"}
        name={"notes"}
        value={notes || ""}
        onChange={(e) => {
          setNotes(e.target.value);
        }}
        disabled={!isOngoing}
      />
    </div>
  );
}

function NotesViewer({
  meet,
  isOngoing,
}: {
  meet: MeetInfo;
  isOngoing: boolean;
}) {
  const socket = useSockets();
  const [notes, setNotes] = useState<string | undefined>(meet.notes);

  useEffect(() => {
    if (!isOngoing) return;
    const handleUpdateNotes = (data: string) => {
      setNotes(data);
    };
    socket.on("update-notes", handleUpdateNotes);
    return () => {
      socket.off("update-notes", handleUpdateNotes);
    };
  }, [isOngoing, socket]);

  return (
    <div className={"flex flex-col gap-2"}>
      <SectionTitle>
        <Icon icon={"note-sticky"} className={"w-6"} />
        Notes
      </SectionTitle>
      <FormTextArea id={"notes"} name={"notes"} value={notes || ""} disabled />
    </div>
  );
}

function PrescriptionEditor({
  meet,
  meetToken,
  isOngoing,
}: {
  meet: MeetInfo;
  meetToken: string;
  isOngoing: boolean;
}) {
  const socket = useSockets();
  const [prescription, setPrescription] = useState<string | undefined>(
    meet.prescription,
  );

  useEffect(() => {
    if (!isOngoing) return;
    socket.emit("update-meet", {
      meetToken,
      data: { name: "prescription", value: prescription },
    });
  }, [socket, prescription, meetToken, isOngoing]);

  return (
    <div className={"flex flex-col gap-2"}>
      <SectionTitle>
        <Icon icon={"clipboard"} className={"w-6"} />
        Prescription
      </SectionTitle>
      <FormTextArea
        id={"prescription"}
        name={"prescription"}
        value={prescription || ""}
        onChange={(e) => {
          setPrescription(e.target.value);
        }}
        disabled={!isOngoing}
      />
    </div>
  );
}

function PrescriptionViewer({
  meet,
  isOngoing,
}: {
  meet: MeetInfo;
  isOngoing: boolean;
}) {
  const socket = useSockets();
  const [prescription, setPrescription] = useState<string | undefined>(
    meet.prescription,
  );

  useEffect(() => {
    if (!isOngoing) return;
    const handleUpdatePrescription = (data: string) => {
      setPrescription(data);
    };
    socket.on("update-prescription", handleUpdatePrescription);
    return () => {
      socket.off("update-prescription", handleUpdatePrescription);
    };
  }, [isOngoing, socket]);

  return (
    <div className={"flex flex-col gap-2"}>
      <SectionTitle>
        <Icon icon={"clipboard"} className={"w-6"} />
        Prescription
      </SectionTitle>
      <FormTextArea
        id={"prescription"}
        name={"prescription"}
        value={prescription || ""}
        disabled
      />
    </div>
  );
}

function Chat({
  meet,
  meetToken,
  role,
  isOngoing,
}: {
  meet: MeetInfo;
  meetToken: string;
  role: string;
  isOngoing: boolean;
}) {
  const socket = useSockets();
  const [chat, setChat] = useState(meet.chat || []);

  useEffect(() => {
    if (!isOngoing) return;
    const handleReceiveMessage = (message: {
      message: string;
      sender: string;
      timestamp: number;
    }) => {
      setChat((prevChat) => {
        return [...prevChat, message];
      });
    };
    socket.on("receive-message", handleReceiveMessage);
    return () => {
      socket.off("receive-message", handleReceiveMessage);
    };
  }, [isOngoing, socket]);

  return (
    <div className={"flex flex-col gap-2"}>
      <SectionTitle>
        <Icon icon={"message"} className={"w-6"} />
        Chat
      </SectionTitle>
      <div className="flex flex-col gap-4 w-full p-2 border border-gray-200 rounded-md">
        <div className="flex flex-col gap-1 w-full p-2">
          {chat.length !== 0 ? (
            chat.map((message, index) => {
              const isSender = message.sender === role;
              const floatDirection = isSender ? "justify-end" : "justify-start";
              const bubbleColor = isSender ? "bg-blue-500" : "bg-foreground";
              return (
                <div
                  key={index}
                  className={`flex gap-1 ${floatDirection} w-full`}
                >
                  <div
                    className={`flex flex-col gap-0.5 w-full sm:w-auto sm:min-w-48 sm:max-w-md p-2 ${bubbleColor} text-background border border-transparent rounded-md`}
                  >
                    <p className="text-sm font-semibold">
                      {isSender ? "Me" : message.sender}
                    </p>
                    <p className="text-sm">{message.message}</p>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-sm text-gray-600">
              {isOngoing ? "No messages yet" : "No messages"}
            </p>
          )}
        </div>
        {isOngoing && <ChatBox meetToken={meetToken} />}
      </div>
    </div>
  );
}

function ChatBox({ meetToken }: { meetToken: string }) {
  const socket = useSockets();
  const [message, setMessage] = useState<string>("");

  return (
    <div className={"flex flex-row gap-2"}>
      <FormInput
        type="text"
        placeholder="Type a message"
        id={"chat-box"}
        name={"chat-box"}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <Button
        type="button"
        onClick={() => {
          socket.emit("send-message", {
            meetToken,
            message,
          });
          setMessage("");
        }}
      >
        Send
      </Button>
    </div>
  );
}
