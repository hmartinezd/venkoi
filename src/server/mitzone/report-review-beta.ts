import {createReportReview} from './report-review';

// Same public Android client key. The user JWT and Supabase reviewer role are required.
export const betaReview = createReportReview({
  origin: "https://arnikuoruzadqydhqfoj.supabase.co",
  publishableKey: "sb_publishable_H54Ykhbobv3HzcaK1kxH7Q_lSyz2UFc",
});
