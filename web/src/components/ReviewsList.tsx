import type { Review } from "../types";
import { EmptyState } from "./EmptyState";
import styles from "./ReviewsList.module.css";

interface ReviewsListProps {
  reviews: Review[];
  rating: number;
}

export function ReviewsList({ reviews, rating }: ReviewsListProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.summary}>
        <span className={styles.score}>★ {rating.toFixed(1)}</span>
        <span className={styles.count}>
          {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
        </span>
      </div>

      {reviews.length === 0 ? (
        <EmptyState title="No reviews yet" description="Be the first guest to review this apartment." />
      ) : (
        <ul className={styles.list}>
          {reviews.map((review) => (
            <li key={review.id} className={styles.item}>
              <div className={styles.itemHeader}>
                <span className={styles.author}>{review.authorName}</span>
                <span className={styles.itemRating}>★ {review.rating.toFixed(1)}</span>
              </div>
              <p>{review.comment}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
