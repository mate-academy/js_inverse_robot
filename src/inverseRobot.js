'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverseRobot = Object.fromEntries(Object.entries(robot).map(
    ([key, value]) => [value, key]
  ));

  if (Object.keys(reverseRobot).length < Object.values(robot).length) {
    return null;
  } else {
    return reverseRobot;
  }
}

module.exports = inverseRobot;
