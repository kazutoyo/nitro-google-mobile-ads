/// Each SDK presentation reports dismissal and the earned reward independently.
final class RewardedEvents<Reward> {
  private var onReward: ((Reward) -> Void)?
  private var onClose: ((Error?) -> Void)?

  init(onReward: @escaping (Reward) -> Void, onClose: @escaping (Error?) -> Void) {
    self.onReward = onReward
    self.onClose = onClose
  }

  func earned(_ reward: Reward) {
    let notify = onReward
    onReward = nil
    notify?(reward)
  }

  func closed(_ error: Error?) {
    let notify = onClose
    onClose = nil
    if error != nil { onReward = nil }
    notify?(error)
  }
}
