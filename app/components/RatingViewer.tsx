import Icon from "@/app/components/Icon";

export default function RatingViewer({ rating }: { rating: number | null }) {
  return (
    <div className={"flex flex-row gap-1"}>
      {rating ? (
        [...Array(5)].map((_, i) => (
          <Icon
            icon={["fas", "star"]}
            key={i}
            className={`w-4 ${rating > i ? "text-yellow-500" : "text-gray-500"}`}
          />
        ))
      ) : (
        <span className={"text-gray-500"}>No rating</span>
      )}
    </div>
  );
}
