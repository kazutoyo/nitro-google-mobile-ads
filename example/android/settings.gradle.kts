pluginManagement {
  val nitro = java.util.Properties()
  val paths = file("../.nitro/android/paths.properties")
  val reader = paths.reader(Charsets.UTF_8)
  reader.use { nitro.load(it) }
  val cliDirectory = nitro.getProperty("cliDirectory")
  val pluginDirectory = File(cliDirectory, "android/gradle-plugin")
  includeBuild(pluginDirectory)
  repositories { google(); mavenCentral(); gradlePluginPortal() }
}
dependencyResolutionManagement {
  repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
  repositories {
    google()
    mavenCentral()
    maven("https://artifactory.bidmachine.io/bidmachine") {
      content {
        includeGroupByRegex("io\\.bidmachine(\\..*)?")
        includeGroup("com.explorestack")
      }
    }
    maven("https://cboost.jfrog.io/artifactory/chartboost-ads/") {
      content {
        includeGroup("com.chartboost")
        includeModule("com.iab.omid.library", "chartboost-omsdk-android")
      }
    }
    maven("https://imobile.github.io/adnw-sdk-android") {
      content { includeGroup("jp.co.imobile") }
    }
    maven("https://imobile-maio.github.io/maven") {
      content { includeGroup("com.maio") }
    }
    maven("https://dl-maven-android.mintegral.com/repository/mbridge_android_sdk_oversea") {
      content { includeGroup("com.mbridge.msdk.oversea") }
    }
    maven("https://artifact.bytedance.com/repository/pangle/") {
      content { includeGroup("com.pangle.global") }
    }
    maven("https://repo.pubmatic.com/artifactory/public-repos") {
      content { includeGroupByRegex("com\\.pubmatic(\\..*)?") }
    }
  }
}
rootProject.name = "AdsExample"

val nitro = java.util.Properties()
val paths = file("../.nitro/android/paths.properties")
val reader = paths.reader(Charsets.UTF_8)
reader.use { nitro.load(it) }
include(":app", ":runtime")
val runtimePath = nitro.getProperty("runtimeDirectory")
val runtimeDirectory = file(runtimePath)
project(":runtime").projectDir = runtimeDirectory
val configDirectory = nitro.getProperty("configDirectory")
gradle.beforeProject {
  extensions.extraProperties.set("nitroUIConfigDirectory", configDirectory)
}
