'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const fixedRobot = {};
  const robotKeys = Object.keys(robot);
  const robotValues = Object.values(robot);

  for (const i in robotValues) {
    const firstIndex = robotValues.indexOf(robotValues[i]);
    const lastIndex = robotValues.lastIndexOf(robotValues[i]);

    if (firstIndex !== lastIndex) {
      return null;
    }

    fixedRobot[robotValues[i]] = robotKeys[i];
  }

  return fixedRobot;
}

module.exports = inverseRobot;
