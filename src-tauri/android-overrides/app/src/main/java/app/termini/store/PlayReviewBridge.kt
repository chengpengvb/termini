package app.termini.store

import android.app.Activity
import com.google.android.play.core.review.ReviewManagerFactory
import java.util.concurrent.CountDownLatch
import java.util.concurrent.TimeUnit

class PlayReviewBridge {
  companion object {
    @JvmStatic
    fun requestReview(activity: Activity, unused: String): String {
      val manager = ReviewManagerFactory.create(activity)
      val latch = CountDownLatch(1)
      var result = "ERROR:review flow timed out"
      manager.requestReviewFlow().addOnCompleteListener { request ->
        if (!request.isSuccessful) {
          result = "ERROR:" + (request.exception?.message ?: "review request failed")
          latch.countDown()
          return@addOnCompleteListener
        }
        manager.launchReviewFlow(activity, request.result).addOnCompleteListener { launch ->
          result = if (launch.isSuccessful) {
            "OK"
          } else {
            "ERROR:" + (launch.exception?.message ?: "review launch failed")
          }
          latch.countDown()
        }
      }
      latch.await(15, TimeUnit.SECONDS)
      return result
    }
  }
}
