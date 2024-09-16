'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverceRobots = {};

  for (const key in robot) {
    if (reverceRobots.hasOwnProperty(robot[key])) {
      return null;
    }
    reverceRobots[robot[key]] = key;
  }

  return reverceRobots;
}

module.exports = inverseRobot;

inverseRobot({}, []);
