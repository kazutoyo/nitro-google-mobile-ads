import Foundation

@main
struct RewardedEventsTest {
  static func main() {
    for dismissFirst in [false, true] {
      var observed: [String] = []
      let events = RewardedEvents<Int>(
        onReward: { observed.append("reward \($0)") },
        onClose: { _ in observed.append("closed") }
      )
      if dismissFirst { events.closed(nil) }
      events.earned(10)
      if !dismissFirst { events.closed(nil) }
      events.earned(20)
      events.closed(nil)
      precondition(observed == (dismissFirst ? ["closed", "reward 10"] : ["reward 10", "closed"]))
    }

    var closedWithError = false
    let failed = RewardedEvents<Int>(
      onReward: { _ in preconditionFailure("A failed presentation must not grant a reward") },
      onClose: { closedWithError = $0 != nil }
    )
    failed.closed(NSError(domain: "RewardedEventsTest", code: 1))
    failed.earned(10)
    precondition(closedWithError)
  }
}
