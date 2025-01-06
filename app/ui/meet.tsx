"use client";

import { MeetInfo } from "@/app/lib/definitions";
import { FormInput, FormTextArea } from "@/app/components/form";
import { Button } from "@/app/components/Button";
import React, { useEffect, useState } from "react";
import useSockets from "@/app/hooks/sockets";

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

  useEffect(() => {
    socket.emit("join-room", {
      meetToken,
    });
  }, [meetToken, socket]);

  const isDentist = role === "dentist";
  return (
    <div className={"flex flex-col gap-4 p-6"}>
      <div className={"flex flex-col gap-2"}>
        <SectionTitle>Details</SectionTitle>
        <div className={"flex flex-wrap gap-6 p-2"}>
          <div>
            <SectionSubtitle>Start Time</SectionSubtitle>
            <p className="flex-1 text-sm text-gray-600">
              {new Date(meet.startTime).toLocaleString()}
            </p>
          </div>
          <div>
            <SectionSubtitle>End Time</SectionSubtitle>
            {meet.endTime ? (
              <p className="text-sm text-gray-600">
                {new Date(meet.endTime).toLocaleString()}
              </p>
            ) : (
              <Button purpose={"danger"}>End Meet</Button>
            )}
          </div>
          <div>
            <SectionSubtitle>Status</SectionSubtitle>
            <p className="text-sm text-gray-600">{meet.status}</p>
          </div>
        </div>
      </div>
      {isDentist ? (
        <NotesEditor meet={meet} meetToken={meetToken} />
      ) : (
        <NotesViewer meet={meet} />
      )}
      {isDentist ? (
        <PrescriptionEditor meet={meet} meetToken={meetToken} />
      ) : (
        <PrescriptionViewer meet={meet} />
      )}
      <Chat meet={meet} meetToken={meetToken} role={role} />
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-bold text-foreground">{children}</h2>;
}

function SectionSubtitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-sm font-semibold text-foreground">{children}</h3>;
}

function NotesEditor({
  meet,
  meetToken,
}: {
  meet: MeetInfo;
  meetToken: string;
}) {
  const socket = useSockets();
  const [notes, setNotes] = useState<string | undefined>(meet.notes);

  useEffect(() => {
    socket.emit("update-meet", {
      meetToken,
      data: { name: "notes", value: notes },
    });
  });

  return (
    <div className={"flex flex-col gap-2"}>
      <SectionTitle>Notes</SectionTitle>
      <FormTextArea
        id={"notes"}
        name={"notes"}
        value={notes}
        onChange={(e) => {
          setNotes(e.target.value);
        }}
      />
    </div>
  );
}

function NotesViewer({ meet }: { meet: MeetInfo }) {
  const socket = useSockets();
  const [notes, setNotes] = useState<string | undefined>(meet.notes);

  useEffect(() => {
    socket.on("update-notes", (data) => {
      if (data !== null) setNotes(data);
    });
  });

  return (
    <div className={"flex flex-col gap-2"}>
      <SectionTitle>Notes</SectionTitle>
      <FormTextArea id={"notes"} name={"notes"} value={notes} disabled />
    </div>
  );
}

function PrescriptionEditor({
  meet,
  meetToken,
}: {
  meet: MeetInfo;
  meetToken: string;
}) {
  const socket = useSockets();
  const [prescription, setPrescription] = useState<string | undefined>(
    meet.prescription,
  );

  useEffect(() => {
    socket.emit("update-meet", {
      meetToken,
      data: { name: "prescription", value: prescription },
    });
  }, [socket, prescription, meetToken]);

  return (
    <div className={"flex flex-col gap-2"}>
      <SectionTitle>Prescription</SectionTitle>
      <FormTextArea
        id={"prescription"}
        name={"prescription"}
        value={prescription}
        onChange={(e) => {
          setPrescription(e.target.value);
        }}
      />
    </div>
  );
}

function PrescriptionViewer({ meet }: { meet: MeetInfo }) {
  const socket = useSockets();
  const [prescription, setPrescription] = useState<string | undefined>(
    meet.prescription,
  );

  useEffect(() => {
    socket.on("update-prescription", (data) => {
      if (data !== null) setPrescription(data);
    });
  }, [socket]);

  return (
    <div className={"flex flex-col gap-2"}>
      <SectionTitle>Prescription</SectionTitle>
      <FormTextArea
        id={"prescription"}
        name={"prescription"}
        value={prescription}
        disabled
      />
    </div>
  );
}

function Chat({
  meet,
  meetToken,
  role,
}: {
  meet: MeetInfo;
  meetToken: string;
  role: string;
}) {
  const socket = useSockets();
  const [chat, setChat] = useState(meet.chat || []);

  useEffect(() => {
    socket.on("receive-message", (message) => {
      setChat((prevChat) => {
        return [...prevChat, message];
      });
    });
  }, [socket]);

  return (
    <div className={"flex flex-col gap-2"}>
      <SectionTitle>Chat</SectionTitle>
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
            <p className="text-sm text-gray-600">No messages yet</p>
          )}
        </div>
        <ChatBox meetToken={meetToken} />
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
