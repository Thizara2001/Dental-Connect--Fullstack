"use client";

import { MeetInfo } from "@/app/lib/definitions";
import { FormInput, FormTextArea } from "@/app/components/form";
import { Button } from "@/app/components/Button";
import React, { useState } from "react";

export default function Meet({
  meet,
  role,
}: {
  meet: MeetInfo;
  role: "patient" | "dentist";
}) {
  const isDentist = role === "dentist";
  return (
    <form className={"flex flex-col gap-4 p-6"}>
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
      <div className={"flex flex-col gap-2"}>
        <SectionTitle>Notes</SectionTitle>
        <FormTextArea
          id={"notes"}
          name={"notes"}
          value={meet.notes}
          disabled={!isDentist}
        />
      </div>
      <div className={"flex flex-col gap-2"}>
        <SectionTitle>Prescription</SectionTitle>
        <FormTextArea
          id={"prescription"}
          name={"prescription"}
          value={meet.prescription}
          disabled={!isDentist}
        />
      </div>
      <div className={"flex flex-col gap-2"}>
        <SectionTitle>Chat</SectionTitle>
        <div className="flex flex-col gap-4 w-full p-2 border border-gray-200 rounded-md">
          <div className="flex flex-col w-full p-2">
            {meet.chat ? (
              meet.chat.map((message) => {
                const floatDirection =
                  message.sender === role ? "justify-end" : "justify-start";
                return (
                  <div
                    key={message.timestamp}
                    className={`flex gap-1 ${floatDirection} w-full`}
                  >
                    <div className={"flex flex-col gap-0.5 max-w-60"}>
                      <p className="text-sm font-semibold text-gray-700">
                        {message.sender}
                      </p>
                      <p className="text-sm text-gray-600">{message.message}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-sm text-gray-600">No messages yet</p>
            )}
          </div>
          <ChatBox />
        </div>
      </div>
    </form>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-bold text-foreground">{children}</h2>;
}

function SectionSubtitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-sm font-semibold text-foreground">{children}</h3>;
}

function ChatBox() {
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
      <Button type="button">Send</Button>
    </div>
  );
}
